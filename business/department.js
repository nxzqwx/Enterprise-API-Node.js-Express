const BusinessEntity = require("./businessentity");

class Department extends BusinessEntity {
    get(company, dept_id) {
        return this.dl.getDepartment(company, dept_id);
    }
    
    getAll(company) {
        return this.dl.getAllDepartment(company);
    }
    
    insert(company, dept_name, dept_no, location) {
    if (!dept_name || dept_name.trim() === "") {
        return { error: "Department name cannot be empty." };
    }
    if (!dept_no || dept_no.trim() === "") {
        return { error: "Department number cannot be empty." };
    }

    const allDepts = this.dl.getAllDepartment(company);
    const existingDept = allDepts.find(d => d.dept_no === dept_no);
    if (existingDept) {
        return { error: `Department number ${dept_no} already exists.` };
    }

    const dept = new this.dl.Department(company, dept_name, dept_no, location);
    try {
        return this.dl.insertDepartment(dept);
    } catch (error) {
        return { error: "An unexpected error occurred while inserting department." };
    }
}


    
    update(company, dept_id, dept_name, dept_no, location) {
    const dept = this.dl.getDepartment(company, dept_id);
    if (!dept) {
        return { error: `Department with dept_id ${dept_id} does not exist.` };
    }
    if (!dept_name || dept_name.trim() === "") {
        return { error: "Department name cannot be empty." };
    }
    const allDepts = this.dl.getAllDepartment(company);
    const existingDept = allDepts.find(d => d.dept_no === dept_no && d.getId() !== dept_id);
    if (existingDept) {
        return { error: `Department number ${dept_no} already exists.` };
    }

    dept.setDeptName(dept_name);
    dept.setDeptNo(dept_no);
    dept.setLocation(location);
    try {
        return this.dl.updateDepartment(dept);
    } catch (error) {
        return { error: "An unexpected error occurred while updating department." };
    }
}

    
    delete(company, dept_id) {
        return this.dl.deleteDepartment(company, dept_id);
    }
}

module.exports = new Department();
