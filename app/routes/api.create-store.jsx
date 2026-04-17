import { authenticate } from "../shopify.server";

export async function action({ request }) {
  try {
    await authenticate.admin(request);

    const webhookUrl = "https://hook.eu1.make.com/xlkxhfov689fmrrsupzqnhg8fet8pyzo";

    const payload = {
      source: "dominexis_app",
      trigger_type: "manual_test",
      mega_store: false,
      extra_products: 5,
      logo: true,
      niche_mode: "custom",
      niche_selected: "Baby",
      store_language: "Italiano",
      store_name: "Dominexis Test Store",
      created_at: new Date().toISOString(),
    };

    const makeResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!makeResponse.ok) {
      return new Response(
        JSON.stringify({
          message: "Errore invio a Make",
          status: makeResponse.status,
        }),
        {
          status: 500,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    }

    return new Response(
      JSON.stringify({
        message: "Webhook inviato a Make 🚀",
        sent_payload: payload,
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        message: "Errore webhook",
        error: error?.message || "Errore sconosciuto",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}