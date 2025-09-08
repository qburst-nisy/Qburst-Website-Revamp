async function getHomePageData() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/home-page?`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_BEARER_TOKEN}`,
      "Content-Type": "application/json"
    },
    cache: "force-cache"
  });
  return res.json();
}

export { getHomePageData };
