# Bland order lookup mock

A stand-in for the order lookup endpoint the Bland AI voice agent calls, so the Bland
side can be built and tested before the real interface is ready.

It does nothing. Whatever postcode and order number you give it, it returns the same
example order.

## Endpoint

```
GET /order/{user_postcode}/{order_id}
```

```bash
curl https://<your-site>.netlify.app/order/M11AE/3000120077
```

```json
{
  "ok": true,
  "message": "Order 3000120077 is Despatched. It is with DPD, tracking number 1Z999AA10123456784.",
  "data": {
    "order": {
      "order_id": "3000120077",
      "status": "Despatched",
      "tracking_number": "1Z999AA10123456784",
      "carrier": "DPD",
      "tracking_url": "https://track.dpd.co.uk/parcels/1Z999AA10123456784"
    },
    "postcode": "M11AE"
  }
}
```

`order_id` and `postcode` are echoed straight back from the URL. Everything else is
fixed. Change it by editing `EXAMPLE_ORDER` in `netlify/functions/order.mts`.

## Bland variable mapping

| Bland variable          | JSON path                      |
| ----------------------- | ------------------------------ |
| `{{output.ok}}`         | `$.ok`                         |
| `{{output.message}}`    | `$.message`                    |
| `{{output.data}}`       | `$.data`                       |
| `{{output.Status}}`     | `$.data.order.status`          |
| `{{output.Tracking Number}}` | `$.data.order.tracking_number` |

## Deploying

Connect the repo to Netlify — no build command, no environment variables. `netlify.toml`
already sets the publish and functions directories, and the function declares its own
route, so there are no redirects to configure.

## Running locally

```bash
npm install
npx netlify dev
```

Then `curl http://localhost:8888/order/M11AE/3000120077`.
