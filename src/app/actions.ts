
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

export async function trackOrder(
  _previousState: TrackingState,
  formData: FormData
): Promise<TrackingState> {
  const orderNumber = String(
    formData.get("order_number") ?? ""
  ).trim().toUpperCase();

  const trackingCode = String(
    formData.get("tracking_code") ?? ""
  ).trim().toUpperCase();

  // Validate inputs on the server.
  if (
    !orderNumber ||
    !trackingCode ||
    orderNumber.length > 50 ||
    trackingCode.length > 100
  ) {
    return {
      error: "Enter a valid order number and tracking code.",
      order: null,
    };
  }

  try {
    const supabase = getTrackingDatabase();

    const { data, error } = await supabase.rpc(
      "lookup_customer_order",
      {
        p_order_number: orderNumber,
        p_tracking_code: trackingCode,
      }
    );

    if (error) {
      console.error("TRACKING LOOKUP ERROR:", {
        code: error.code,
        message: error.message,
      });

      return {
        error: "Tracking is temporarily unavailable. Please try again.",
        order: null,
      };
    }

    if (!data) {
      return {
        error:
          "Order not found. Please verify your order number and tracking code.",
        order: null,
      };
    }

    return {
      error: "",
      order: data as TrackingOrder,
    };
  } catch (error) {
    console.error(
      "TRACKING SERVER ERROR:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return {
      error: "Tracking is temporarily unavailable. Please try again.",
      order: null,
    };
  }
}
