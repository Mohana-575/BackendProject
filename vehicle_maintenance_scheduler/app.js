const express = require("express");
const axios = require("axios");

const app = express();

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2JxMWE0NzM0QHZ2aXQubmV0IiwiZXhwIjoxNzgwNjQwMTExLCJpYXQiOjE3ODA2MzkyMTEsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI1NTEwMmRkZC0yNzY1LTQ2OWEtOTRhZS01NDJkZWE4MjVkODgiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJrYW1pcmVkZHkgbW9oYW5hIGNoYW5kcmlrYSIsInN1YiI6Ijg1YWRlZmI0LWM1ODYtNGY1YS1iOTM2LTM2MjVlMDQ1M2RjMSJ9LCJlbWFpbCI6IjIzYnExYTQ3MzRAdnZpdC5uZXQiLCJuYW1lIjoia2FtaXJlZGR5IG1vaGFuYSBjaGFuZHJpa2EiLCJyb2xsTm8iOiIyM2JxMWE0NzM0IiwiYWNjZXNzQ29kZSI6IlFRZEVZeSIsImNsaWVudElEIjoiODVhZGVmYjQtYzU4Ni00ZjVhLWI5MzYtMzYyNWUwNDUzZGMxIiwiY2xpZW50U2VjcmV0IjoieEVKVkdBcVJQV3RQQnJoeiJ9.ASJiZmmn2JF2-olwJaq8fgZADbVguZOXwSIQ0YXxrKU";
const headers = {
    Authorization: `Bearer ${TOKEN}`
};

app.get("/schedule", async (req, res) => {

    try {

        const depotResponse = await axios.get(
            "http://4.224.186.213/evaluation-service/depots",
            { headers }
        );

        console.log("Depot Response:");
        console.log(depotResponse.data);

        const vehicleResponse = await axios.get(
            "http://4.224.186.213/evaluation-service/vehicles",
            { headers }
        );

        console.log("Vehicle Response:");
        console.log(vehicleResponse.data);

        res.json({
            depots: depotResponse.data,
            vehicles: vehicleResponse.data
        });

    } catch (error) {

        console.error(error.response?.data || error.message);

        res.status(500).json({
            error: error.response?.data || error.message
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});