import type { Config, Context } from "@netlify/functions";

/**
 * Mock of the Bland AI order lookup:
 *   GET /order/{user_postcode}/{order_id}
 *
 * Always returns the same example order. Nothing is looked up and nothing is
 * validated - the postcode and order id are echoed back exactly as sent.
 * Edit EXAMPLE_ORDER below to change what Bland hears.
 */

const EXAMPLE_ORDER = {
	status: "Despatched",
	tracking_number: "1Z999AA10123456784",
	carrier: "DPD",
	tracking_url: "https://track.dpd.co.uk/parcels/1Z999AA10123456784",
	email: "joel.morton@ignitiongroup.uk"
};

export default async (_request: Request, context: Context) => {
	const { postcode, orderId } = context.params;

	const order = { order_id: orderId, ...EXAMPLE_ORDER };

	return Response.json({
		ok: true,
		message: `Order ${order.order_id} is ${order.status}. It is with ${order.carrier}, tracking number ${order.tracking_number}.`,
		data: { order, postcode },
	});
};

export const config: Config = {
	path: "/order/:postcode/:orderId",
};
