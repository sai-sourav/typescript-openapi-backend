import axiosInstance from "../../config/axios";
import MockAdapter from "axios-mock-adapter";

function mockingUtility() {
  const mock = new MockAdapter(axiosInstance, { onNoMatch: "passthrough" });
  return mock;
}

export default mockingUtility;
