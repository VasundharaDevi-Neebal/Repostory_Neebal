import { test } from "@playwright/test";
import env from "../config/env.js";

test("Read Environment Variables", async () => {

    console.log(env.URL);

    console.log(env.USERNAM);

    console.log(env.PASSWORD);

});