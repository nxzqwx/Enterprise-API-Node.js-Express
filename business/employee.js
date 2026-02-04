/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
const BusinessEntity = require("./businessentity");

class Employee extends BusinessEntity {
    
    // GET single employee
    get(emp_id) {
        return this.dl.getEmployee(emp_id);
    }
    
    // GET all employees for company
    getAll(company) {
        return this.dl.getAllEmployee(company);
    }
    
    // POST - Insert new employee with validations
    insert(emp_name, emp_no, hire_date, job, salary, dept_id, mng_id, company) {
        // Validation 1: dept_id must exist
        const dept = this.dl.getDepartment(company, dept_id);
        if (!dept) {
            return { error: `Department with dept_id ${dept_id} does not exist.` };
        }
        
        // Validation 2: mng_id must exist (or be 0)
        if (mng_id !== 0) {
            const manager = this.dl.getEmployee(mng_id);
            if (!manager) {
                return { error: `Manager with emp_id ${mng_id} does not exist.` };
            }
        }
        
        // Validation 3: hire_date must be today or earlier
        const hireDateObj = new Date(hire_date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        hireDateObj.setHours(0, 0, 0, 0);
        
        if (hireDateObj > today) {
            return { error: `Hire date ${hire_date} cannot be in the future.` };
        }
        
        // Validation 4: hire_date must be Monday-Friday (not weekend)
        const dayOfWeek = hireDateObj.getDay(); // 0=Sunday, 6=Saturday
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            return { error: `Hire date ${hire_date} cannot be on a weekend. Must be Monday-Friday.` };
        }
        
        // Create and insert employee
        const emp = new this.dl.Employee(emp_name, emp_no, hire_date, job, salary, dept_id, mng_id);
        const result = this.dl.insertEmployee(emp);
        
        // Validation 5: emp_no must be unique (handled by database)
        if (!result || result.getId() <= 0) {
            return { error: `Employee not inserted. emp_no ${emp_no} may already exist.` };
        }
        
        return result;
    }
    
    // PUT - Update employee with same validations
    update(emp_id, emp_name, emp_no, hire_date, job, salary, dept_id, mng_id, company) {
        // Check if employee exists
        const emp = this.dl.getEmployee(emp_id);
        if (!emp) {
            return { error: `Employee with emp_id ${emp_id} does not exist.` };
        }
        
        // Same validations as insert
        const dept = this.dl.getDepartment(company, dept_id);
        if (!dept) {
            return { error: `Department with dept_id ${dept_id} does not exist.` };
        }
        
        if (mng_id !== 0) {
            const manager = this.dl.getEmployee(mng_id);
            if (!manager) {
                return { error: `Manager with emp_id ${mng_id} does not exist.` };
            }
        }
        
        const hireDateObj = new Date(hire_date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        hireDateObj.setHours(0, 0, 0, 0);
        
        if (hireDateObj > today) {
            return { error: `Hire date ${hire_date} cannot be in the future.` };
        }
        
        const dayOfWeek = hireDateObj.getDay();
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            return { error: `Hire date ${hire_date} cannot be on a weekend. Must be Monday-Friday.` };
        }
        
        // Update employee fields
        emp.setEmpName(emp_name);
        emp.setEmpNo(emp_no);
        emp.setHireDate(hire_date);
        emp.setJob(job);
        emp.setSalary(salary);
        emp.setDeptId(dept_id);
        emp.setMngId(mng_id);
        
        const result = this.dl.updateEmployee(emp);
        if (!result) {
            return { error: `Could not update employee with emp_id ${emp_id}` };
        }
        
        return result;
    }
    
    // DELETE employee
    delete(emp_id) {
        return this.dl.deleteEmployee(emp_id);
    }
}

module.exports = new Employee();
