# Azure Infrastructure

This project contains Terraform code to provision a basic infrastructure in Azure.

## Resources

The following resources will be created:

-   A **Resource Group** to hold all the resources.
-   **Networking**:
    -   A Virtual Network (VNet)
    -   Public and Private Subnets
-   An **Application Gateway** to manage and route traffic.
-   A **Compute** virtual machine instance.

## Structure

The project is structured into modules:

-   **networking**: Creates the VNet and subnets.
-   **appgw**: Creates the Application Gateway.
-   **compute**: Creates the virtual machine.

## How to Use

1.  Initialize Terraform: `terraform init`
2.  Review the plan: `terraform plan`
3.  Apply the changes: `terraform apply`
