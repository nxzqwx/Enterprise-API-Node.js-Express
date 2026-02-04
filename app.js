/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
const express = require("express");
const app = express();
const port = 3000;
const base = "/gredicak-antonio-p3/api";
const departmentRouter = require("./service/department");
const departmentsRouter = require("./service/departments");  
const employeeRouter = require("./service/employee");
const employeesRouter = require("./service/employees");
const timecardRouter = require("./service/timecard");
const timecardsRouter = require("./service/timecards");
const companyRouter = require("./service/company");


app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.use(`${base}/department`, departmentRouter);
app.use(`${base}/departments`, departmentsRouter);  
app.use(`${base}/employee`, employeeRouter);
app.use(`${base}/employees`, employeesRouter);
app.use(`${base}/timecard`, timecardRouter);
app.use(`${base}/timecards`, timecardsRouter);
app.use(`${base}/company`, companyRouter);

app.listen(port, ()=>{
    console.log(`App is running at http://localhost:${port}/`);
});

module.exports = app;



