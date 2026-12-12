import axiosInstance from "../../config/axios";
import MockAdapter from "axios-mock-adapter";
import { mockLoans } from "./loans";

function mockingUtility() {
  const mock = new MockAdapter(axiosInstance, { onNoMatch: "passthrough" });
  mockLoans(mock);
  return mock;
}

export default mockingUtility;
