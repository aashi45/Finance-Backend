
const router = require("express").Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const { auth, allow } = require("../middleware/auth");

router.get("/summary", auth, allow("ANALYST", "ADMIN"), async (req, res) => {
  const income = await prisma.record.aggregate({
    _sum: { amount: true },
    where: { type: "INCOME", isDeleted: false }
  });

  const expense = await prisma.record.aggregate({
    _sum: { amount: true },
    where: { type: "EXPENSE", isDeleted: false }
  });

  res.json({
    totalIncome: income._sum.amount || 0,
    totalExpense: expense._sum.amount || 0,
    netBalance: (income._sum.amount || 0) - (expense._sum.amount || 0)
  });
});

router.get("/category", auth, allow("ANALYST", "ADMIN"), async (req, res) => {
  const data = await prisma.$queryRaw`
    SELECT category, SUM(amount) as total
    FROM Record
    WHERE isDeleted = false
    GROUP BY category
  `;
  res.json(data);
});

module.exports = router;
