
const { z } = require("zod");

module.exports = z.object({
  amount: z.number().positive(),
  type: z.enum(["INCOME", "EXPENSE"]),
  category: z.string(),
  date: z.string(),
  notes: z.string().optional()
});
