import { Construct } from "constructs";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";
import * as path from "path";


interface LambdaProps {
    tableName: string;
    table: dynamodb.Table;
}


export class InventarioLambda extends Construct {
    public readonly func: lambda.Function;


    constructor(scope: Construct, id: string, props: LambdaProps) {
        super(scope, id);


        this.func = new lambda.Function(this, "LambdaInventario", {
            runtime: lambda.Runtime.NODEJS_22_X,
            handler: "handler.handler",
            code: lambda.Code.fromAsset(path.join(__dirname, "..", "lambda")),
            environment: {
                TABLE_NAME: props.tableName
            }
        });


        props.table.grantWriteData(this.func);
    }
    
}