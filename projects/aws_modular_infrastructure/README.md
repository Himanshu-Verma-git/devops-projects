# AWS Modular Infrastructure

This project contains Terraform code to provision a modular infrastructure in AWS.

## Structure

The project is structured into modules:

-   **network**: Creates the networking resources (e.g., VPC, subnets).
-   **database**: Creates the database resources.
-   **compute**: Creates the compute resources (e.g., EC2 instances).

It also contains an `env` directory to manage different environments (e.g., dev, prod).

## How to Use

1.  Navigate to the desired environment directory under `env`.
2.  Initialize Terraform: `terraform init`
3.  Review the plan: `terraform plan`
4.  Apply the changes: `terraform apply`