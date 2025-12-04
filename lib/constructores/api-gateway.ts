import { Construct } from "constructs";
import * as apigw from "aws-cdk-lib/aws-apigateway";
import * as lambda from "aws-cdk-lib/aws-lambda";


interface ApiProps {
    handler: lambda.Function;
}

export class InventarioApi extends Construct {
    public readonly url: string;


    constructor(scope: Construct, id: string, props: ApiProps) {
        super(scope, id);

        const api = new apigw.RestApi(this, "InventarioApi", {
            restApiName: "InventarioService",
            deployOptions: { stageName: "pdn" }
        });

        const v1 = api.root.addResource("v1");
        const inventario = v1.addResource("inventario");

        inventario.addMethod("POST", new apigw.LambdaIntegration(props.handler));

        this.url = api.url + "v1/inventario";
    }

}