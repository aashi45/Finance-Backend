
const router = require("express").Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const { auth, allow } = require("../middleware/auth");
const schema = require("../validation/record");

router.post("/", auth, allow("ADMIN"), async (req, res) => {
  const data = schema.parse(req.body);
  const record = await prisma.record.create({
    data: { ...data, userId: req.user.id }
  });
  res.status(201).json(record);
});

router.get("/", auth, async (req, res) => {
  const { page = 1, limit = 10, type, category } = req.query;

  const records = await prisma.record.findMany({
    where: {
      isDeleted: false,
      ...(type && { type }),
      ...(category && { category })
    },
    skip: (page - 1) * limit,
    take: Number(limit)
  });

  res.json(records);
});

router.delete("/:id", auth, allow("ADMIN"), async (req, res) => {
  await prisma.record.update({
    where: { id: req.params.id },
    data: { isDeleted: true }
  });
  res.json({ msg: "Deleted" });
});

module.exports = router;
