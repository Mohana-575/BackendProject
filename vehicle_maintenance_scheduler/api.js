const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2JxMWE0NzM0QHZ2aXQubmV0IiwiZXhwIjoxNzgwNjM2NDM0LCJpYXQiOjE3ODA2MzU1MzQsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIyOTJjODIyNy05ZGVkLTRjM2UtYTQwMS1lODlmMjkyMTYxMjkiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJrYW1pcmVkZHkgbW9oYW5hIGNoYW5kcmlrYSIsInN1YiI6Ijg1YWRlZmI0LWM1ODYtNGY1YS1iOTM2LTM2MjVlMDQ1M2RjMSJ9LCJlbWFpbCI6IjIzYnExYTQ3MzRAdnZpdC5uZXQiLCJuYW1lIjoia2FtaXJlZGR5IG1vaGFuYSBjaGFuZHJpa2EiLCJyb2xsTm8iOiIyM2JxMWE0NzM0IiwiYWNjZXNzQ29kZSI6IlFRZEVZeSIsImNsaWVudElEIjoiODVhZGVmYjQtYzU4Ni00ZjVhLWI5MzYtMzYyNWUwNDUzZGMxIiwiY2xpZW50U2VjcmV0IjoieEVKVkdBcVJQV3RQQnJoeiJ9.3X-kSOEp8TxlyCoBTTCiNSrxTBIpvoiqC1ClAifGk5c";

const headers = {
    Authorization: `Bearer ${TOKEN}`
};

async function getDepots() {
    const response = await axios.get(
        "http://4.224.186.213/evaluation-service/depots",
        { headers }
    );

    return response.data.depots;
}

async function getVehicles() {
    const response = await axios.get(
        "http://4.224.186.213/evaluation-service/vehicles",
        { headers }
    );

    return response.data.vehicles;
}

module.exports = {
    getDepots,
    getVehicles
};