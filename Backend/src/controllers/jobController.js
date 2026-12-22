const Company = require("../models/Company");
const Job = require("../models/Job");

const createJob = async (req, res) => {
    try{
        const { company, role, eligibility, packageLpa, applicationStartDate, applicationDeadline } = req.body || {};

        if(!company || !role || !eligibility || packageLpa === undefined || !applicationStartDate || !applicationDeadline){
            return res.status(400).json({
                success: false,
                message: "Please provide all required job details."
            });
        }

        if (!/^[0-9a-fA-F]{24}$/.test(company)) {
            return res.status(400).json({
                success: false,
                message: "Invalid company ID."
            });
        }

        const existingCompany = await Company.findById(company);

        if(!existingCompany){
            return res.status(404).json({
                success: false,
                message: "Company not found."
            });
        }

        const job = await Job.create({
            company,
            role,
            eligibility,
            packageLpa,
            applicationStartDate,
            applicationDeadline
        });

        return res.status(201).json({
            success: true,
            message: "Job created successfully.",
            job
        });

    }catch(error){
        console.error("Error creating job: ", error);

        if(error.name === "ValidationError"){
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};

const updateJob = async (req, res) => {
    try{
        const {id: jobId} = req.params;

        if (!/^[0-9a-fA-F]{24}$/.test(jobId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID."
            });
        }

        const job = await Job.findById(jobId);

        if(!job){
            return res.status(404).json({
                success: false,
                message: "Job not found."
            });
        }

        const { company, role, eligibility, packageLpa, applicationStartDate, applicationDeadline } = req.body || {};

        if(company !== undefined){
            if (!/^[0-9a-fA-F]{24}$/.test(company)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid company ID."
                });
            }

            const existingCompany = await Company.findById(company);

            if(!existingCompany){
                return res.status(404).json({
                    success: false,
                    message: "Company not found."
                });
            }

            job.company = company;
        }

        if (role !== undefined) job.role = role;
        if (eligibility !== undefined) job.eligibility = eligibility;
        if (packageLpa !== undefined) job.packageLpa = packageLpa;
        if (applicationStartDate !== undefined) job.applicationStartDate = applicationStartDate;
        if (applicationDeadline !== undefined) job.applicationDeadline = applicationDeadline;

        await job.save();

        return res.status(200).json({
            success: true,
            message: "Job updated successfully.",
            job
        });
    }catch(error){
        console.error("Error updating job: ", error);

        if(error.name === "ValidationError" || error.name === "CastError"){
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }

};

const getAllJobs = async (req, res) => {
    try{
        const jobs = await Job.find().populate("company", "name description website");
        
        return res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });
    }catch(error){
        console.error("Error fetching jobs: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};

module.exports = { createJob, updateJob, getAllJobs };