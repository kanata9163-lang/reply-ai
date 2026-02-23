export default async function handler(req, res) {
  const { text } = req.body;

  res.status(200).json({
    response_type: "in_channel",
    text: "テスト成功: " + text
  });
}
