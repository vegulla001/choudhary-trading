import { Prisma } from "@prisma/client";

export function decimal(
  value: Prisma.Decimal | number | string,
): Prisma.Decimal {
  return new Prisma.Decimal(value);
}

export function money(
  value: Prisma.Decimal | number | string,
): Prisma.Decimal {
  return decimal(value).toDecimalPlaces(2);
}

export function multiply(
  a: Prisma.Decimal | number | string,
  b: Prisma.Decimal | number | string,
): Prisma.Decimal {
  return decimal(a).mul(decimal(b));
}

export function add(
  a: Prisma.Decimal | number | string,
  b: Prisma.Decimal | number | string,
): Prisma.Decimal {
  return decimal(a).add(decimal(b));
}

export function subtract(
  a: Prisma.Decimal | number | string,
  b: Prisma.Decimal | number | string,
): Prisma.Decimal {
  return decimal(a).sub(decimal(b));
}

export function calculateTripFinancials(trip: {
  transportAmount: Prisma.Decimal;
  otherCosts: Prisma.Decimal;

  sources: Array<{
    weight: Prisma.Decimal;
    rate: Prisma.Decimal;
  }>;

  destinations: Array<{
    weight: Prisma.Decimal;
    rate: Prisma.Decimal;
  }>;

  commissions: Array<{
    amount: Prisma.Decimal;
  }>;
}) {
  let supplierPurchases =
    new Prisma.Decimal(0);

  let sellerSales =
    new Prisma.Decimal(0);

  let commissions =
    new Prisma.Decimal(0);

  for (const source of trip.sources) {
    supplierPurchases =
      supplierPurchases.add(
        source.weight.mul(source.rate),
      );
  }

  for (const destination of trip.destinations) {
    sellerSales =
      sellerSales.add(
        destination.weight.mul(
          destination.rate,
        ),
      );
  }

  for (const commission of trip.commissions) {
    commissions =
      commissions.add(commission.amount);
  }

  const transport =
    trip.transportAmount;

  const otherCosts =
    trip.otherCosts;

  const totalExpenses =
    supplierPurchases
      .add(transport)
      .add(otherCosts)
      .add(commissions);

  const grossProfit =
    sellerSales.sub(totalExpenses);

  const profitMargin =
    sellerSales.gt(0)
      ? grossProfit
          .div(sellerSales)
          .mul(100)
      : new Prisma.Decimal(0);

  return {
    supplierPurchases:
      supplierPurchases.toDecimalPlaces(2),

    sellerSales:
      sellerSales.toDecimalPlaces(2),

    transport:
      transport.toDecimalPlaces(2),

    otherCosts:
      otherCosts.toDecimalPlaces(2),

    commissions:
      commissions.toDecimalPlaces(2),

    totalExpenses:
      totalExpenses.toDecimalPlaces(2),

    grossProfit:
      grossProfit.toDecimalPlaces(2),

    profitMargin:
      profitMargin.toDecimalPlaces(2),
  };
}