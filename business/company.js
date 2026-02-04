/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

const BusinessEntity = require("./businessentity");

class Company extends BusinessEntity {
    
    // DELETE all data for a company
    delete(company) {
        // Must delete in order: timecards -> employees -> departments
        // to respect foreign key constraints
        
        // 1. Get all departments for this company
        const departments = this.dl.getAllDepartment(company);
        
        // 2. For each department, get employees and delete their timecards
        for (let dept of departments) {
            const employees = this.dl.getAllEmployee(company);
            
            for (let emp of employees) {
                if (emp.getDeptId() === dept.getId()) {
                    // Delete all timecards for this employee
                    const timecards = this.dl.getAllTimecard(emp.getId());
                    for (let tc of timecards) {
                        this.dl.deleteTimecard(tc.getId());
                    }
                    // Delete the employee
                    this.dl.deleteEmployee(emp.getId());
                }
            }
        }
        
        // 3. Delete all departments
        for (let dept of departments) {
            this.dl.deleteDepartment(company, dept.getId());
        }
        
        return { success: `All data for company ${company} deleted.` };
    }
}

module.exports = new Company();

