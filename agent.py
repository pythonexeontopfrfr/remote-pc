
const { getStore } = require("@netlify/blobs");

exports.handler = async (event) => {
    const store = getStore("remote-pc-devices");
    const token = process.env.DEVICE_TOKEN;

    if (!token) {
        return {
            statusCode: 500,
            body: "Device authentication is not configured"
        };
    }

    if (event.httpMethod === "POST") {
        if (event.headers["x-device-token"] !== token) {
            return { statusCode: 401, body: "Unauthorized" };
        }

        try {
            const device = JSON.parse(event.body);
            const devices = await store.get("devices", { type: "json" }) || [];

            const updated = devices.filter(d => d.id !== device.id);
            updated.push({
                id: device.id,
                name: device.name,
                os: device.os,
                online: true,
                lastSeen: new Date().toISOString()
            });

            await store.setJSON("devices", updated);

            return {
                statusCode: 200,
                body: JSON.stringify({ success: true })
            };
        } catch {
            return { statusCode: 400, body: "Invalid device data" };
        }
    }

    if (event.httpMethod === "GET") {
        const devices = await store.get("devices", { type: "json" }) || [];

        return {
            statusCode: 200,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ devices })
        };
    }

    return { statusCode: 405, body: "Method not allowed" };
};
