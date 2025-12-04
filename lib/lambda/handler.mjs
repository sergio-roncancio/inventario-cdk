import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "crypto";

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {

    try {
        const body = typeof event.body === "string" ? JSON.parse(event.body) : event.body;

        const { nombreProducto, Precio, Cantidad } = body || {};


        if (!nombreProducto || Precio === undefined || Cantidad === undefined) {
            return {
                statusCode: 400,
                body: JSON.stringify({ message: "Faltan parametros" })
            };
        }

        const id = randomUUID();

        const item = {
            id,
            nombreProducto,
            Precio,
            Cantidad,
            creadoEn: new Date().toISOString()
        };

        await ddb.send(new PutCommand({
            TableName: process.env.TABLE_NAME,
            Item: item
        }));

        return {
            statusCode: 201,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(item)
        };
        
    } catch (err) {
        console.error(err);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: "Error interno", error: String(err) })
        };
    }

};