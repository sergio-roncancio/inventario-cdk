import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import { DynamoInventarioTable } from "./constructores/tabla-dynamo";
import { InventarioLambda } from "./constructores/funcion-lambda";
import { InventarioApi } from "./constructores/api-gateway";


export class InventarioStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const table = new DynamoInventarioTable(this, "InventarioTable");

    const lambda = new InventarioLambda(this, "InventarioLambda", {
      tableName: table.table.tableName,
      table: table.table
    });


    const api = new InventarioApi(this, "InventarioApi", {
      handler: lambda.func
    });

    new cdk.CfnOutput(this, "ApiUrl", { value: api.url });
    new cdk.CfnOutput(this, "TableName", { value: table.table.tableName });
  }

}
