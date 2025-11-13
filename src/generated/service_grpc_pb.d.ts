// package: example
// file: service.proto

/* tslint:disable */
/* eslint-disable */

import * as grpc from "@grpc/grpc-js";
import * as service_pb from "./service_pb";

interface IGreeterServiceService extends grpc.ServiceDefinition<grpc.UntypedServiceImplementation> {
    sayHello: IGreeterServiceService_ISayHello;
    sayHelloStream: IGreeterServiceService_ISayHelloStream;
    sayHelloBidirectional: IGreeterServiceService_ISayHelloBidirectional;
}

interface IGreeterServiceService_ISayHello extends grpc.MethodDefinition<service_pb.HelloRequest, service_pb.HelloResponse> {
    path: "/example.GreeterService/SayHello";
    requestStream: false;
    responseStream: false;
    requestSerialize: grpc.serialize<service_pb.HelloRequest>;
    requestDeserialize: grpc.deserialize<service_pb.HelloRequest>;
    responseSerialize: grpc.serialize<service_pb.HelloResponse>;
    responseDeserialize: grpc.deserialize<service_pb.HelloResponse>;
}
interface IGreeterServiceService_ISayHelloStream extends grpc.MethodDefinition<service_pb.HelloRequest, service_pb.HelloResponse> {
    path: "/example.GreeterService/SayHelloStream";
    requestStream: false;
    responseStream: true;
    requestSerialize: grpc.serialize<service_pb.HelloRequest>;
    requestDeserialize: grpc.deserialize<service_pb.HelloRequest>;
    responseSerialize: grpc.serialize<service_pb.HelloResponse>;
    responseDeserialize: grpc.deserialize<service_pb.HelloResponse>;
}
interface IGreeterServiceService_ISayHelloBidirectional extends grpc.MethodDefinition<service_pb.HelloRequest, service_pb.HelloResponse> {
    path: "/example.GreeterService/SayHelloBidirectional";
    requestStream: true;
    responseStream: true;
    requestSerialize: grpc.serialize<service_pb.HelloRequest>;
    requestDeserialize: grpc.deserialize<service_pb.HelloRequest>;
    responseSerialize: grpc.serialize<service_pb.HelloResponse>;
    responseDeserialize: grpc.deserialize<service_pb.HelloResponse>;
}

export const GreeterServiceService: IGreeterServiceService;

export interface IGreeterServiceServer extends grpc.UntypedServiceImplementation {
    sayHello: grpc.handleUnaryCall<service_pb.HelloRequest, service_pb.HelloResponse>;
    sayHelloStream: grpc.handleServerStreamingCall<service_pb.HelloRequest, service_pb.HelloResponse>;
    sayHelloBidirectional: grpc.handleBidiStreamingCall<service_pb.HelloRequest, service_pb.HelloResponse>;
}

export interface IGreeterServiceClient {
    sayHello(request: service_pb.HelloRequest, callback: (error: grpc.ServiceError | null, response: service_pb.HelloResponse) => void): grpc.ClientUnaryCall;
    sayHello(request: service_pb.HelloRequest, metadata: grpc.Metadata, callback: (error: grpc.ServiceError | null, response: service_pb.HelloResponse) => void): grpc.ClientUnaryCall;
    sayHello(request: service_pb.HelloRequest, metadata: grpc.Metadata, options: Partial<grpc.CallOptions>, callback: (error: grpc.ServiceError | null, response: service_pb.HelloResponse) => void): grpc.ClientUnaryCall;
    sayHelloStream(request: service_pb.HelloRequest, options?: Partial<grpc.CallOptions>): grpc.ClientReadableStream<service_pb.HelloResponse>;
    sayHelloStream(request: service_pb.HelloRequest, metadata?: grpc.Metadata, options?: Partial<grpc.CallOptions>): grpc.ClientReadableStream<service_pb.HelloResponse>;
    sayHelloBidirectional(): grpc.ClientDuplexStream<service_pb.HelloRequest, service_pb.HelloResponse>;
    sayHelloBidirectional(options: Partial<grpc.CallOptions>): grpc.ClientDuplexStream<service_pb.HelloRequest, service_pb.HelloResponse>;
    sayHelloBidirectional(metadata: grpc.Metadata, options?: Partial<grpc.CallOptions>): grpc.ClientDuplexStream<service_pb.HelloRequest, service_pb.HelloResponse>;
}

export class GreeterServiceClient extends grpc.Client implements IGreeterServiceClient {
    constructor(address: string, credentials: grpc.ChannelCredentials, options?: Partial<grpc.ClientOptions>);
    public sayHello(request: service_pb.HelloRequest, callback: (error: grpc.ServiceError | null, response: service_pb.HelloResponse) => void): grpc.ClientUnaryCall;
    public sayHello(request: service_pb.HelloRequest, metadata: grpc.Metadata, callback: (error: grpc.ServiceError | null, response: service_pb.HelloResponse) => void): grpc.ClientUnaryCall;
    public sayHello(request: service_pb.HelloRequest, metadata: grpc.Metadata, options: Partial<grpc.CallOptions>, callback: (error: grpc.ServiceError | null, response: service_pb.HelloResponse) => void): grpc.ClientUnaryCall;
    public sayHelloStream(request: service_pb.HelloRequest, options?: Partial<grpc.CallOptions>): grpc.ClientReadableStream<service_pb.HelloResponse>;
    public sayHelloStream(request: service_pb.HelloRequest, metadata?: grpc.Metadata, options?: Partial<grpc.CallOptions>): grpc.ClientReadableStream<service_pb.HelloResponse>;
    public sayHelloBidirectional(options?: Partial<grpc.CallOptions>): grpc.ClientDuplexStream<service_pb.HelloRequest, service_pb.HelloResponse>;
    public sayHelloBidirectional(metadata?: grpc.Metadata, options?: Partial<grpc.CallOptions>): grpc.ClientDuplexStream<service_pb.HelloRequest, service_pb.HelloResponse>;
}
