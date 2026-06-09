import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Cancel Job Run",
					"value": "Cancel Job Run",
					"action": "Cancel Job Run",
					"description": "Cancels a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/virtualclusters/{{$parameter[\"virtualClusterId\"]}}/jobruns/{{$parameter[\"jobRunId\"]}}"
						}
					}
				},
				{
					"name": "Describe Job Run",
					"value": "Describe Job Run",
					"action": "Describe Job Run",
					"description": "Displays detailed information about a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualclusters/{{$parameter[\"virtualClusterId\"]}}/jobruns/{{$parameter[\"jobRunId\"]}}"
						}
					}
				},
				{
					"name": "Create Job Template",
					"value": "Create Job Template",
					"action": "Create Job Template",
					"description": "Creates a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/jobtemplates"
						}
					}
				},
				{
					"name": "List Job Templates",
					"value": "List Job Templates",
					"action": "List Job Templates",
					"description": "Lists job templates based on a set of parameters. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/jobtemplates"
						}
					}
				},
				{
					"name": "Create Managed Endpoint",
					"value": "Create Managed Endpoint",
					"action": "Create Managed Endpoint",
					"description": "Creates a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/virtualclusters/{{$parameter[\"virtualClusterId\"]}}/endpoints"
						}
					}
				},
				{
					"name": "List Managed Endpoints",
					"value": "List Managed Endpoints",
					"action": "List Managed Endpoints",
					"description": "Lists managed endpoints based on a set of parameters. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualclusters/{{$parameter[\"virtualClusterId\"]}}/endpoints"
						}
					}
				},
				{
					"name": "Create Virtual Cluster",
					"value": "Create Virtual Cluster",
					"action": "Create Virtual Cluster",
					"description": "Creates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/virtualclusters"
						}
					}
				},
				{
					"name": "List Virtual Clusters",
					"value": "List Virtual Clusters",
					"action": "List Virtual Clusters",
					"description": "Lists information about the specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualclusters"
						}
					}
				},
				{
					"name": "Delete Job Template",
					"value": "Delete Job Template",
					"action": "Delete Job Template",
					"description": "Deletes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/jobtemplates/{{$parameter[\"templateId\"]}}"
						}
					}
				},
				{
					"name": "Describe Job Template",
					"value": "Describe Job Template",
					"action": "Describe Job Template",
					"description": "Displays detailed information about a specified job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/jobtemplates/{{$parameter[\"templateId\"]}}"
						}
					}
				},
				{
					"name": "Delete Managed Endpoint",
					"value": "Delete Managed Endpoint",
					"action": "Delete Managed Endpoint",
					"description": "Deletes a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/virtualclusters/{{$parameter[\"virtualClusterId\"]}}/endpoints/{{$parameter[\"endpointId\"]}}"
						}
					}
				},
				{
					"name": "Describe Managed Endpoint",
					"value": "Describe Managed Endpoint",
					"action": "Describe Managed Endpoint",
					"description": "Displays detailed information about a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualclusters/{{$parameter[\"virtualClusterId\"]}}/endpoints/{{$parameter[\"endpointId\"]}}"
						}
					}
				},
				{
					"name": "Delete Virtual Cluster",
					"value": "Delete Virtual Cluster",
					"action": "Delete Virtual Cluster",
					"description": "Deletes a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/virtualclusters/{{$parameter[\"virtualClusterId\"]}}"
						}
					}
				},
				{
					"name": "Describe Virtual Cluster",
					"value": "Describe Virtual Cluster",
					"action": "Describe Virtual Cluster",
					"description": "Displays detailed information about a specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualclusters/{{$parameter[\"virtualClusterId\"]}}"
						}
					}
				},
				{
					"name": "List Job Runs",
					"value": "List Job Runs",
					"action": "List Job Runs",
					"description": "Lists job runs based on a set of parameters. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/virtualclusters/{{$parameter[\"virtualClusterId\"]}}/jobruns"
						}
					}
				},
				{
					"name": "Start Job Run",
					"value": "Start Job Run",
					"action": "Start Job Run",
					"description": "Starts a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/virtualclusters/{{$parameter[\"virtualClusterId\"]}}/jobruns"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Lists the tags assigned to the resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Assigns tags to resources. A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize your Amazon Web Services resources by attributes such as purpose, owner, or environment. When you have many resources of the same type, you can quickly identify a specific resource based on the tags you've assigned to it. For example, you can define a set of tags for your Amazon EMR on EKS clusters to help you track each cluster's owner and stack level. We recommend that you devise a consistent set of tag keys for each resource type. You can then search and filter the resources based on the tags that you add.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes tags from resources.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}#tagKeys"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /virtualclusters/{virtualClusterId}/jobruns/{jobRunId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Job Run"
					]
				}
			}
		},
		{
			"displayName": "Job Run ID",
			"name": "jobRunId",
			"required": true,
			"description": "The ID of the job run to cancel.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Job Run"
					]
				}
			}
		},
		{
			"displayName": "Virtual Cluster ID",
			"name": "virtualClusterId",
			"required": true,
			"description": "The ID of the virtual cluster for which the job run will be canceled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Job Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Job Run"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualclusters/{virtualClusterId}/jobruns/{jobRunId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Run"
					]
				}
			}
		},
		{
			"displayName": "Job Run ID",
			"name": "jobRunId",
			"required": true,
			"description": "The ID of the job run request. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Run"
					]
				}
			}
		},
		{
			"displayName": "Virtual Cluster ID",
			"name": "virtualClusterId",
			"required": true,
			"description": "The ID of the virtual cluster for which the job run is submitted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Run"
					]
				}
			}
		},
		{
			"displayName": "POST /jobtemplates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The specified name of the job template.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "The client token of the job template.",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Template Data",
			"name": "jobTemplateData",
			"type": "json",
			"default": "{\n  \"releaseLabel\": {},\n  \"configurationOverrides\": {},\n  \"jobDriver\": {\n    \"sparkSubmitJobDriver\": {},\n    \"sparkSqlJobDriver\": {}\n  },\n  \"parameterConfiguration\": {},\n  \"jobTags\": {}\n}",
			"description": "The values of StartJobRun API requests used in job runs started using the job template.",
			"routing": {
				"send": {
					"property": "jobTemplateData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The tags that are associated with the job template.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Kms Key Arn",
			"name": "kmsKeyArn",
			"type": "string",
			"default": "",
			"description": "The KMS key ARN used to encrypt the job template.",
			"routing": {
				"send": {
					"property": "kmsKeyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "GET /jobtemplates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Created After",
			"name": "createdAfter",
			"description": "The date and time after which the job templates were created.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "createdAfter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Created Before",
			"name": "createdBefore",
			"description": " The date and time before which the job templates were created.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "createdBefore",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": " The maximum number of job templates that can be listed.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": " The token for the next set of job templates to return.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "POST /virtualclusters/{virtualClusterId}/endpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Virtual Cluster ID",
			"name": "virtualClusterId",
			"required": true,
			"description": "The ID of the virtual cluster for which a managed endpoint is created.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the managed endpoint.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "",
			"description": "The type of the managed endpoint.",
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Release Label",
			"name": "releaseLabel",
			"type": "string",
			"default": "",
			"description": "The Amazon EMR release version.",
			"routing": {
				"send": {
					"property": "releaseLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Execution Role Arn",
			"name": "executionRoleArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the execution role.",
			"routing": {
				"send": {
					"property": "executionRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Certificate Arn",
			"name": "certificateArn",
			"type": "string",
			"default": "",
			"description": "The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.",
			"routing": {
				"send": {
					"property": "certificateArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Configuration Overrides",
			"name": "configurationOverrides",
			"type": "json",
			"default": "{\n  \"applicationConfiguration\": [\n    {\n      \"classification\": {},\n      \"configurations\": {}\n    }\n  ],\n  \"monitoringConfiguration\": {}\n}",
			"description": "A configuration specification to be used to override existing configurations.",
			"routing": {
				"send": {
					"property": "configurationOverrides",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "The client idempotency token for this create call.",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The tags of the managed endpoint. ",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualclusters/{virtualClusterId}/endpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Managed Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Virtual Cluster ID",
			"name": "virtualClusterId",
			"required": true,
			"description": "The ID of the virtual cluster.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Managed Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Created Before",
			"name": "createdBefore",
			"description": "The date and time before which the endpoints are created.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "createdBefore",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Managed Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Created After",
			"name": "createdAfter",
			"description": " The date and time after which the endpoints are created.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "createdAfter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Managed Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Types",
			"name": "types",
			"description": "The types of the managed endpoints.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "types",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Managed Endpoints"
					]
				}
			}
		},
		{
			"displayName": "States",
			"name": "states",
			"description": "The states of the managed endpoints.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "states",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Managed Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of managed endpoints that can be listed.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Managed Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": " The token for the next set of managed endpoints to return. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Managed Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Managed Endpoints"
					]
				}
			}
		},
		{
			"displayName": "POST /virtualclusters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Virtual Cluster"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The specified name of the virtual cluster.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Virtual Cluster"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Provider",
			"name": "containerProvider",
			"type": "json",
			"default": "{\n  \"id\": {},\n  \"info\": {}\n}",
			"description": "The information about the container provider.",
			"routing": {
				"send": {
					"property": "containerProvider",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Virtual Cluster"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "The client token of the virtual cluster.",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Virtual Cluster"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The tags assigned to the virtual cluster.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Virtual Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Virtual Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualclusters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Virtual Clusters"
					]
				}
			}
		},
		{
			"displayName": "Container Provider ID",
			"name": "containerProviderId",
			"description": "The container provider ID of the virtual cluster.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "containerProviderId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Virtual Clusters"
					]
				}
			}
		},
		{
			"displayName": "Container Provider Type",
			"name": "containerProviderType",
			"description": "The container provider type of the virtual cluster. Amazon EKS is the only supported type as of now.",
			"default": "EKS",
			"type": "options",
			"options": [
				{
					"name": "EKS",
					"value": "EKS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "containerProviderType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Virtual Clusters"
					]
				}
			}
		},
		{
			"displayName": "Created After",
			"name": "createdAfter",
			"description": "The date and time after which the virtual clusters are created.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "createdAfter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Virtual Clusters"
					]
				}
			}
		},
		{
			"displayName": "Created Before",
			"name": "createdBefore",
			"description": "The date and time before which the virtual clusters are created.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "createdBefore",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Virtual Clusters"
					]
				}
			}
		},
		{
			"displayName": "States",
			"name": "states",
			"description": "The states of the requested virtual clusters.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "states",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Virtual Clusters"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of virtual clusters that can be listed.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Virtual Clusters"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of virtual clusters to return. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Virtual Clusters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Virtual Clusters"
					]
				}
			}
		},
		{
			"displayName": "DELETE /jobtemplates/{templateId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job Template"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the job template that will be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job Template"
					]
				}
			}
		},
		{
			"displayName": "GET /jobtemplates/{templateId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Template"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "The ID of the job template that will be described.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Job Template"
					]
				}
			}
		},
		{
			"displayName": "DELETE /virtualclusters/{virtualClusterId}/endpoints/{endpointId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Endpoint ID",
			"name": "endpointId",
			"required": true,
			"description": "The ID of the managed endpoint.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Virtual Cluster ID",
			"name": "virtualClusterId",
			"required": true,
			"description": "The ID of the endpoint's virtual cluster.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualclusters/{virtualClusterId}/endpoints/{endpointId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Endpoint ID",
			"name": "endpointId",
			"required": true,
			"description": "This output displays ID of the managed endpoint.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Virtual Cluster ID",
			"name": "virtualClusterId",
			"required": true,
			"description": "The ID of the endpoint's virtual cluster.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Managed Endpoint"
					]
				}
			}
		},
		{
			"displayName": "DELETE /virtualclusters/{virtualClusterId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Virtual Cluster"
					]
				}
			}
		},
		{
			"displayName": "Virtual Cluster ID",
			"name": "virtualClusterId",
			"required": true,
			"description": "The ID of the virtual cluster that will be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Virtual Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Virtual Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualclusters/{virtualClusterId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Virtual Cluster"
					]
				}
			}
		},
		{
			"displayName": "Virtual Cluster ID",
			"name": "virtualClusterId",
			"required": true,
			"description": "The ID of the virtual cluster that will be described.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Virtual Cluster"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Virtual Cluster"
					]
				}
			}
		},
		{
			"displayName": "GET /virtualclusters/{virtualClusterId}/jobruns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Virtual Cluster ID",
			"name": "virtualClusterId",
			"required": true,
			"description": "The ID of the virtual cluster for which to list the job run. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Created Before",
			"name": "createdBefore",
			"description": "The date and time before which the job runs were submitted.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "createdBefore",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Created After",
			"name": "createdAfter",
			"description": "The date and time after which the job runs were submitted.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "createdAfter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "The name of the job run.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Runs"
					]
				}
			}
		},
		{
			"displayName": "States",
			"name": "states",
			"description": "The states of the job run.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "states",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of job runs that can be listed.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of job runs to return.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Runs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /virtualclusters/{virtualClusterId}/jobruns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Virtual Cluster ID",
			"name": "virtualClusterId",
			"required": true,
			"description": "The virtual cluster ID for which the job run request is submitted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the job run.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "The client idempotency token of the job run request. ",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Execution Role Arn",
			"name": "executionRoleArn",
			"type": "string",
			"default": "",
			"description": "The execution role ARN for the job run.",
			"routing": {
				"send": {
					"property": "executionRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Release Label",
			"name": "releaseLabel",
			"type": "string",
			"default": "",
			"description": "The Amazon EMR release version to use for the job run.",
			"routing": {
				"send": {
					"property": "releaseLabel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Job Driver",
			"name": "jobDriver",
			"type": "json",
			"default": "{\n  \"sparkSubmitJobDriver\": {\n    \"entryPoint\": {},\n    \"entryPointArguments\": {},\n    \"sparkSubmitParameters\": {}\n  },\n  \"sparkSqlJobDriver\": {}\n}",
			"description": "Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.",
			"routing": {
				"send": {
					"property": "jobDriver",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Configuration Overrides",
			"name": "configurationOverrides",
			"type": "json",
			"default": "{\n  \"applicationConfiguration\": [\n    {\n      \"classification\": {},\n      \"configurations\": {}\n    }\n  ],\n  \"monitoringConfiguration\": {}\n}",
			"description": "A configuration specification to be used to override existing configurations.",
			"routing": {
				"send": {
					"property": "configurationOverrides",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The tags assigned to job runs.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Job Template ID",
			"name": "jobTemplateId",
			"type": "string",
			"default": "",
			"description": "The job template ID to be used to start the job run.",
			"routing": {
				"send": {
					"property": "jobTemplateId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Job Template Parameters",
			"name": "jobTemplateParameters",
			"type": "json",
			"default": "{}",
			"description": "The values of job template parameters to start a job run.",
			"routing": {
				"send": {
					"property": "jobTemplateParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Retry Policy Configuration",
			"name": "retryPolicyConfiguration",
			"type": "json",
			"default": "{}",
			"description": "The configuration of the retry policy that the job runs on.",
			"routing": {
				"send": {
					"property": "retryPolicyConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Job Run"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The ARN of tagged resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The ARN of resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The tags assigned to resources.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{resourceArn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The ARN of resources.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "The tag keys of the resources.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
];
