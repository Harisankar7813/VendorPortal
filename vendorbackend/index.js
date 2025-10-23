const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const request = require("request");
const X2JS = require("x2js");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

// Test endpoint
app.get("/test", (req, res) => {
    res.json({ message: "Backend is running!", timestamp: new Date().toISOString() });
});

// SOAP Login endpoint only
app.post("/custlogin", (req, res) => {
    const { customerId, password } = req.body;

const soapBody = `

<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZHS_FM_LOGIN_VENDOR>
         <IV_LIFNR>${customerId}</IV_LIFNR>
         <IV_PASSWORD>${password}</IV_PASSWORD>
      </urn:ZHS_FM_LOGIN_VENDOR>
   </soapenv:Body>
</soapenv:Envelope>

    `;

    const options = {
    method: 'POST',
    url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zhs_web_login_vendor?sap-client=100',
    headers: {
        'Content-Type': 'text/xml;charset=UTF-8',
        'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
        'Cookie': 'sap-usercontext=sap-client=100'
    },
    body: soapBody,
    timeout: 10000 // Wait 10 seconds instead of default ~2s
};


    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

app.post("/custprofile", (req, res) => {
    const { vendorId } = req.body;

    console.log("Fetching customer profile for:", vendorId);

const soapBody = `

<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZHS_FM_PROFILE_VENDOR>
         <!-- Input: Customer ID -->
         <IV_LIFNR>${vendorId}</IV_LIFNR>
      </urn:ZHS_FM_PROFILE_VENDOR>
   </soapenv:Body>
</soapenv:Envelope>

    `;

    const options = {
    method: 'POST',
    url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zhs_web_profile_vendor?sap-client=100',
    headers: {
        'Content-Type': 'text/xml;charset=UTF-8',
        'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
        'Cookie': 'sap-usercontext=sap-client=100'
    },
    body: soapBody,
    timeout: 10000 // Wait 10 seconds instead of default ~2s
};


    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        console.log("Profile response status:", response.statusCode);
        console.log("Profile response body:", body.substring(0, 500) + "...");

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        console.log("Profile JSON response:", JSON.stringify(jsonResponse, null, 2));
        res.send(jsonResponse);
    });
});

app.post("/custinquiry", (req, res) => {
    const { customerId } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZHS_FM_QUOTATION_VENDOR>
         <IV_LIFNR>${customerId}</IV_LIFNR>
      </urn:ZHS_FM_QUOTATION_VENDOR>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zhs_web_quotation_vendor?sap-client=100',
        headers: {
            'Content-Type': 'text/xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

app.post("/custsalesorder", (req, res) => {
    const { customerId } = req.body;

const soapBody = `

<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZHS_FM_PURCHASE_VENDOR>
         <!-- Input: Customer ID -->
         <IV_LIFNR>${customerId}</IV_LIFNR>
      </urn:ZHS_FM_PURCHASE_VENDOR>
   </soapenv:Body>
</soapenv:Envelope>

    `;

    const options = {
    method: 'POST',
    url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zhs_web_purchase_vendor?sap-client=100',
    headers: {
        'Content-Type': 'text/xml;charset=UTF-8',
        'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
        'Cookie': 'sap-usercontext=sap-client=100'
    },
    body: soapBody,
    timeout: 10000 // Wait 10 seconds instead of default ~2s
};


    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

app.post("/custdelivery", (req, res) => {
    const { customerId } = req.body;

    if (!customerId) {
        return res.status(400).json({ error: "Customer ID is required" });
    }

    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZHS_FM_GOODS_VENDOR>
         <IV_LIFNR>${customerId}</IV_LIFNR>
      </urn:ZHS_FM_GOODS_VENDOR>
   </soapenv:Body>
</soapenv:Envelope>
    `;

    const options = {
    method: 'POST',
    url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zhs_web_goods_vendor?sap-client=100',
    headers: {
        'Content-Type': 'text/xml;charset=UTF-8',
        'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
        'Cookie': 'sap-usercontext=sap-client=100'
    },
    body: soapBody,
    timeout: 10000 // Wait 10 seconds instead of default ~2s
};
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});


app.post("/custinvoice", (req, res) => {
    const { customerId } = req.body;

    console.log("Fetching invoice data for:", customerId);

const soapBody = `

<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZHS_FM_INVOICE_VENDOR>
         <!-- Input: Customer ID -->
         <IV_LIFNR>${customerId}</IV_LIFNR>
      </urn:ZHS_FM_INVOICE_VENDOR>
   </soapenv:Body>
</soapenv:Envelope>

    `;

    const options = {
    method: 'POST',
    url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zhs_web_invoice_vendor?sap-client=100',
    headers: {
        'Content-Type': 'text/xml;charset=UTF-8',
        'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
        'Cookie': 'sap-usercontext=sap-client=100'
    },
    body: soapBody,
    timeout: 10000 // Wait 10 seconds instead of default ~2s
};


    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        console.log("Invoice response status:", response.statusCode);
        console.log("Invoice response body:", body.substring(0, 500) + "...");

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        console.log("Invoice JSON response:", JSON.stringify(jsonResponse, null, 2));
        res.send(jsonResponse);
    });
});


app.post("/custpayage", (req, res) => {
    const { username } = req.body;

    console.log("Fetching payment aging data for:", username);

const soapBody = `

<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZHS_FM_PAYMENT_VENDOR>
         <!-- Input: Customer ID -->
         <IV_LIFNR>${username}</IV_LIFNR>
      </urn:ZHS_FM_PAYMENT_VENDOR>
   </soapenv:Body>
</soapenv:Envelope>

    `;

    const options = {
    method: 'POST',
    url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zhs_web_payment_vendor?sap-client=100',
    headers: {
        'Content-Type': 'text/xml;charset=UTF-8',
        'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
        'Cookie': 'sap-usercontext=sap-client=100'
    },
    body: soapBody,
    timeout: 10000 // Wait 10 seconds instead of default ~2s
};


    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        console.log("Invoice response status:", response.statusCode);
        console.log("Invoice response body:", body.substring(0, 500) + "...");

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        console.log("Invoice JSON response:", JSON.stringify(jsonResponse, null, 2));
        res.send(jsonResponse);
    });
});

app.post("/custcreddebit", (req, res) => {
    const { customerId } = req.body;

    console.log("Fetching credit/debit memo data for:", customerId);

    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZHS_FM_CREDITDEBIT_VENDOR>
         <IV_LIFNR>${customerId}</IV_LIFNR>
      </urn:ZHS_FM_CREDITDEBIT_VENDOR>
   </soapenv:Body>
</soapenv:Envelope>
`;
 
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zhs_web_creditdebit_vendor?sap-client=100',
        headers: {
            'Content-Type': 'text/xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        console.log("Credit/Debit response status:", response.statusCode);
        console.log("Credit/Debit response body:", body.substring(0, 500) + "...");

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        console.log("Credit/Debit JSON response:", JSON.stringify(jsonResponse, null, 2));
        res.send(jsonResponse);
    });
});

/*app.post("/custoverallsale", (req, res) => {
    const { customerId } = req.body;

    if (!customerId) {
        return res.status(400).json({ error: "Customer ID is required" });
    }

    console.log("Fetching overall sales data for customer:", customerId);

    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZHS_FM_OVERALL_CUST>
         <IV_KUNNR>${customerId}</IV_KUNNR>
      </urn:ZHS_FM_OVERALL_CUST>
   </soapenv:Body>
</soapenv:Envelope>
    `;

    const options = {
    method: 'POST',
    url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zhs_web_new_overall_cust_port?sap-client=100',
    headers: {
        'Content-Type': 'text/xml;charset=UTF-8',
        'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
        'Cookie': 'sap-usercontext=sap-client=100'
    },
    body: soapBody,
    timeout: 10000 // Wait 10 seconds instead of default ~2s
};
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        console.log("Overall sales response status:", response.statusCode);
        console.log("Overall sales response body (partial):", body.substring(0, 500) + "...");

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        console.log("Overall sales JSON response:", JSON.stringify(jsonResponse, null, 2));
        res.send(jsonResponse);
    });
});*/

app.post("/custinvoiceform", (req, res) => {
    const { customerId, documentNumber } = req.body;

    if (!customerId || !documentNumber) {
        return res.status(400).json({ error: "Vendor ID and Accounting  Document Number are required" });
    }

    console.log(`Fetching Adobe Form Invoice for customer: ${customerId}, Document: ${documentNumber}`);

    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZHS_FM_INVOICE_FORMS_VENDOR>
         <IV_LIFNR>${customerId}</IV_LIFNR>
         <IV_BELNR>${documentNumber}</IV_BELNR>
      </urn:ZHS_FM_INVOICE_FORMS_VENDOR>
   </soapenv:Body>
</soapenv:Envelope>
    `;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zhs_web_invoice_nforms_vendor?sap-client=100',
        headers: {
            'Content-Type': 'text/xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody,
        timeout: 10000
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).json({ error: "Request failed" });
        }

        console.log("Invoice Adobe Form status:", response.statusCode);
        console.log("Adobe Form response body (partial):", body.substring(0, 500) + "...");

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});