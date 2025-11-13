// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var service_pb = require('./service_pb.js');

function serialize_example_HelloRequest(arg) {
  if (!(arg instanceof service_pb.HelloRequest)) {
    throw new Error('Expected argument of type example.HelloRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_example_HelloRequest(buffer_arg) {
  return service_pb.HelloRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_example_HelloResponse(arg) {
  if (!(arg instanceof service_pb.HelloResponse)) {
    throw new Error('Expected argument of type example.HelloResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_example_HelloResponse(buffer_arg) {
  return service_pb.HelloResponse.deserializeBinary(new Uint8Array(buffer_arg));
}


var GreeterServiceService = exports.GreeterServiceService = {
  sayHello: {
    path: '/example.GreeterService/SayHello',
    requestStream: false,
    responseStream: false,
    requestType: service_pb.HelloRequest,
    responseType: service_pb.HelloResponse,
    requestSerialize: serialize_example_HelloRequest,
    requestDeserialize: deserialize_example_HelloRequest,
    responseSerialize: serialize_example_HelloResponse,
    responseDeserialize: deserialize_example_HelloResponse,
  },
  sayHelloStream: {
    path: '/example.GreeterService/SayHelloStream',
    requestStream: false,
    responseStream: true,
    requestType: service_pb.HelloRequest,
    responseType: service_pb.HelloResponse,
    requestSerialize: serialize_example_HelloRequest,
    requestDeserialize: deserialize_example_HelloRequest,
    responseSerialize: serialize_example_HelloResponse,
    responseDeserialize: deserialize_example_HelloResponse,
  },
  sayHelloBidirectional: {
    path: '/example.GreeterService/SayHelloBidirectional',
    requestStream: true,
    responseStream: true,
    requestType: service_pb.HelloRequest,
    responseType: service_pb.HelloResponse,
    requestSerialize: serialize_example_HelloRequest,
    requestDeserialize: deserialize_example_HelloRequest,
    responseSerialize: serialize_example_HelloResponse,
    responseDeserialize: deserialize_example_HelloResponse,
  },
};

exports.GreeterServiceClient = grpc.makeGenericClientConstructor(GreeterServiceService, 'GreeterService');
