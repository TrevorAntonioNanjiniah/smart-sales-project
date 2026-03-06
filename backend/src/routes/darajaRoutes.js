const { initiateSTKPush } = require("../services/darajaService");

router.post("/stk", async (req, res) => {
  try {
    const { phone, amount } = req.body;

    const formattedPhone = phone.startsWith("0")
      ? "254" + phone.substring(1)
      : phone;

    const response = await initiateSTKPush(formattedPhone, amount);

    res.json(response);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "STK Push failed" });
  }
});