
exports.handler = async (event) => {
  const token = process.env.COUNTER_API_TOKEN;
  const workspace = process.env.COUNTER_WORKSPACE;
  const counterName = "first-counter-6568";

  if (!token || !workspace) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Counter configuration missing" }),
    };
  }

  const increment = event.queryStringParameters?.increment === "1";
  const action = increment ? "/up" : "";

  try {
    const response = await fetch(
      `https://api.counterapi.dev/v2/${encodeURIComponent(workspace)}/${counterName}${action}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("CounterAPI error:", result);
      return {
        statusCode: 502,
        body: JSON.stringify({ error: "CounterAPI request failed" }),
      };
    }

    const payload = result.data ?? result;
    const count =
      payload.value ??
      payload.count ??
      payload.up_count ??
      payload.current_count;

    if (typeof count !== "number") {
      console.error("Unexpected CounterAPI response:", result);
      return {
        statusCode: 502,
        body: JSON.stringify({ error: "Unexpected counter response" }),
      };
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
      body: JSON.stringify({ count }),
    };
  } catch (error) {
    console.error("Visitor function error:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Unable to load visitor count" }),
    };
  }
};