import React from "react";
import {loadStripe} from "@stripe/stripe-js";
import {Elements} from "@stripe/react-stripe-js";
import Checkoutform from "./Checkoutform";


const PUBLIC_KEY = "pk_test_51SxTtaD5ROBQP5zIg1B92ldIj9uvpg38Js9f9wAIAx3Jqn5KuieyYaFaqFmvfS5oNMDUK8rd01UIrKGwxa1y2baA00E4UJxafr";
const stripeTesyPromise =  loadStripe(PUBLIC_KEY);


const Stripe = () =>{
    return (
        <Elements stripe = {stripeTesyPromise}>
            <Checkoutform />
        </Elements>
    );
};
export default Stripe;