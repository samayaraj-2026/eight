let cart = [];

export async function GET() {
  return Response.json(cart);
}

export async function POST(request) {
  const body = await request.json();
  const exists = cart.find((item) => item.id === body.id);

  if (!exists) {
    cart.push({ ...body, quantity: 1 });
  }

  return Response.json({
    message: exists ? "Already in cart" : "Item Added",
    cart,
  });
}

export async function DELETE(request) {
  const body = await request.json();
  cart = cart.filter((item) => item.id !== body.id);

  return Response.json({
    message: "Item Removed",
    cart,
  });
}

export async function PATCH(request) {

  const body = await request.json();

  cart = cart
    .map((item) =>
      item.id === body.id
        ? { ...item, quantity: Math.max(0, item.quantity - 1) }
        : item
    )
    .filter((item) => item.quantity > 0);

  return Response.json({
    message: "Item Decreased",
    cart,
  });
}