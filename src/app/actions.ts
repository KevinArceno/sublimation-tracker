"use server";

import { getTrackingDatabase } from "@/lib/supabase-admin";

export type TrackingItem = {
  product_name: string;
  quantity: number;
  size: string | null;
};

export type TrackingHistory = {
  status: string;
  created_at: string;
};

export type TrackingOrder = {
  order_number: string;
  status: string;
  order_date: string;
  due_date: string | null;
  items: TrackingItem[];
  history: TrackingHistory[];
};

export type TrackingState = {
  error: string;
  order: TrackingOrder | null;
};

// A lookup by order number is a public lookup. Only return production information.
// NEVER return customer contact details, addresses, prices, tracking codes, or internal IDs.
export async function trackOrder(
  _previousState: TrackingState,
  formData: FormData
): Promise<TrackingState> {
  const orderNumber = String(formData.get("order_number") ?? "")
    .trim()
    .toUpperCase();

  if (!/^SUB-[A-Z0-9]{8,40}$/.test(orderNumber)) {
    return {
      error: "Please enter a valid order number (for example, SUB-XXXXXXXX).",
      order: null,
    };
  }

  try {
    const supabase = getTrackingDatabase();
    // Run queries only on the server, with an explicit allowlist of columns.
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select("id, order_number, status, order_date, due_date")
      .eq("order_number", orderNumber)
      .maybeSingle();

    if (orderError) throw orderError;

    if (!order) {
      return {
        error: "Order not found. Please check the order number and try again.",
        order: null,
      };
    }

    const [itemsResult, historyResult] = await Promise.all([
      supabase
        .from("order_items")
        .select("product_name, quantity, size")
        .eq("order_id", order.id),
      supabase
        .from("production_history")
        .select("status, created_at")
        .eq("order_id", order.id)
        .order("created_at", { ascending: false })
        .limit(100),
    ]);

    if (itemsResult.error) throw itemsResult.error;
    if (historyResult.error) throw historyResult.error;

    return {
      error: "",
      order: {
        order_number: order.order_number,
        status: order.status,
        order_date: order.order_date,
        due_date: order.due_date,
        items: itemsResult.data ?? [],
        history: historyResult.data ?? [],
      },
    };
  } catch (error) {
    // Log the error server-side, without logging user inputs or secret keys.
    console.error("TRACKING SERVER ERROR:", error instanceof Error ? error.message : "Database request failed");
    return {
      error: "Tracking is temporarily unavailable. Please try again.",
      order: null,
    };
  }
}
