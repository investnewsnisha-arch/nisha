export function score(stock) {

  const change =
    ((stock.price - stock.previousClose) /
      stock.previousClose) * 100;

  let ai = 50;

  if (change > 0)
    ai += 10;

  if (stock.volume > 5000000)
    ai += 20;

  if (change > 2)
    ai += 20;

  return {

    ...stock,

    change,

    ai

  };

}