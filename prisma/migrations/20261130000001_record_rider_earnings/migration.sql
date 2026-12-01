ALTER TABLE "Delivery"
ADD COLUMN "riderEarningsPaise" INTEGER NOT NULL DEFAULT 0;

UPDATE "Delivery" AS delivery
SET "riderEarningsPaise" = ROUND(order_record."subtotalPaise" * 500.0 / 10000)::INTEGER
FROM "Order" AS order_record
WHERE delivery."orderId" = order_record."id"
  AND delivery."status" = 'DELIVERED';

UPDATE "RiderProfile" AS rider
SET "totalEarningsPaise" = COALESCE((
  SELECT SUM(delivery."riderEarningsPaise")::INTEGER
  FROM "Delivery" AS delivery
  WHERE delivery."riderProfileId" = rider."id"
    AND delivery."status" = 'DELIVERED'
), 0);
