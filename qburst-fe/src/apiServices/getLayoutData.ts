async function getLayoutData() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/layout?`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_BEARER_TOKEN}`,
      "Content-Type": "application/json"
    },
    cache: "force-cache"
  });
  return res.json();
}

export { getLayoutData };
