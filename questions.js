const quizData = [
  {
    "id": 1,
    "text": "An organization needs to maintain non-discoverable attributes, such as warranty expiration\ndates, for hardware CIs. These attributes are not updated by automated discovery tools.\nWhat method ensures these attributes are accurately maintained for all CIs?",
    "options": [
      "A. Use a scheduled data import to update the attributes from an external source",
      "B. Create a new CI class specifically for non-discoverable attributes",
      "C. Use the CMDB Reconciliation Engine to update the attributes"
    ],
    "correct": "A. Use a scheduled data import to update the attributes from an external source",
    "type": "single"
  },
  {
    "id": 2,
    "text": "A Configuration Manager is managing a CI class in the CMDB. The identification rule(s) needs an\nupdate.\nWhere can the Configuration Manager view and configure the existing identification rule(s) for\nthe class?",
    "options": [
      "A. CI Class Manager",
      "B. API Integrations",
      "C. CI Identifiers module",
      "D. IRE Application"
    ],
    "correct": "A. CI Class Manager\n C. CI Identifiers module",
    "type": "multiple"
  },
  {
    "id": 3,
    "text": "Which default user groups are available when setting up a CMDB Data Manager policy and\nspecifying the task assignment with the Assignment type set to ‘User Group Field’?",
    "options": [
      "A. Support Group",
      "B. Owned by Group",
      "C. Assignment Group",
      "D. Managed By Group"
    ],
    "correct": "B. Owned by Group\n D. Managed By Group",
    "type": "multiple"
  },
  {
    "id": 4,
    "text": "The CMDB Administrator wants to leverage the Staleness metric from the CMDB Health\nDashboard - Correctness Scorecard.\nWhich field is used to calculate the duration of this metric?",
    "options": [
      "A. Created (sys_created_on)",
      "B. Updated (sys_updated_on)",
      "C. Most recent discovery (last_discovery)",
      "D. Last modified on (last_modified)",
      "E. First discovered (first_discovered)"
    ],
    "correct": "B. Updated (sys_updated_on)",
    "type": "single"
  },
  {
    "id": 5,
    "text": "What is the value of using the CMDB in security operations?",
    "options": [
      "A. Allows security team to assess and remediate an incident",
      "B. Enables audits and attestations across CIs",
      "C. Auto-resolves a vulnerability",
      "D. Identifies the IT infrastructure with a vulnerability"
    ],
    "correct": "A. Allows security team to assess and remediate an incident\n D. Identifies the IT infrastructure with a vulnerability",
    "type": "multiple"
  },
  {
    "id": 6,
    "text": "A CMDB Administrator changes the query for the SCCM Service Graph Connector.\nWhat is the impact of this change?",
    "options": [
      "A. Any updates for the SCCM Service Graph Connector will be skipped during the upgrade.",
      "B. Any Scheduled Jobs for the SCCM Service Graph Connector will need to be configured.",
      "C. The Data Source for the SCCM Service Graph Connector will be marked as Inactive."
    ],
    "correct": "A. Any updates for the SCCM Service Graph Connector will be skipped during the\nupgrade.",
    "type": "single"
  },
  {
    "id": 7,
    "text": "What types of policies can be created within CMDB Data Manager?",
    "options": [
      "A. De-duplication",
      "B. Archive",
      "C. Retire",
      "D. Reconciliation"
    ],
    "correct": "B. Archive\n C. Retire",
    "type": "multiple"
  },
  {
    "id": 8,
    "text": "Drag and drop the application service type to the best description.",
    "options": [],
    "correct": "• Service Mapping (Top-down) → Recommended for mission-critical application services\nrequiring a precise approach using patterns\n• Tag Based → Best fit to map cloud-native, container-based, or virtual machine\nenvironments\n• Service Mapping (Connection Suggestion) → Ideal for custom-built applications and\nleverages application fingerprinting to generate service maps in a timely manner\n• Dynamic CI Group → Ideal for small application services that can be easily grouped\nusing filters and CMDB queries",
    "type": "matching"
  },
  {
    "id": 9,
    "text": "A Windows server is reclassified from the Server table [cmdb_ci_server] to the Windows Server\ntable [cmdb_ci_win_server] when processed through the Identification and Reconciliation\nEngine (IRE).\nWhich process occurred?",
    "options": [
      "A. Class Upgrade",
      "B. Class Downgrade",
      "C. Class Change",
      "D. Class Switch"
    ],
    "correct": "A. Class Upgrade",
    "type": "single"
  },
  {
    "id": 10,
    "text": "A CMDB Architect intends to populate the CMDB using the CSDM guidance.\nWhich key stakeholders from the organization should be involved in decisions regarding\npopulation of the CMDB using the CSDM Crawl-Walk approach?",
    "options": [
      "A. Business Service Manager; Technology Service Owner",
      "B. Application Owner; Application Service Owner",
      "C. Customer Service Manager; Infrastructure Manager"
    ],
    "correct": "B. Application Owner; Application Service Owner",
    "type": "single"
  },
  {
    "id": 11,
    "text": "A CMDB Administrator wants to ensure all short-lived CIs that have not been discovered in\nthe past week are removed. After retiring the CI records, which recommended action does\nthe CMDB Administrator take?",
    "options": [
      "A. Create a delete policy",
      "B. Create a business rule",
      "C. Create a scheduled job"
    ],
    "correct": "A. Create a delete policy",
    "type": "single"
  },
  {
    "id": 12,
    "text": "A Configuration Management Governance team is standardizing item using legacy CMDB\nstatus fields to CSDM life cycle status fields. Which table stores the life cycle stage\nstatus?",
    "options": [
      "A. Life Cycle Status [life_cycle_stage_status]",
      "B. Life Cycle Control [life_cycle_control]",
      "C. Life Cycle Stages [life_cycle_stage]",
      "D. Life Cycle Mapping [life_cycle_mapping]"
    ],
    "correct": "B. Life Cycle Control [life_cycle_control]",
    "type": "single"
  },
  {
    "id": 13,
    "text": "A CMDB Administrator would like to minimize stale CIs in the CMDB. Which CMDB Health\nDashboard scorecard displays this information?",
    "options": [
      "A. Completeness",
      "B. Compliance",
      "C. Correctness"
    ],
    "correct": "B. Compliance",
    "type": "single"
  },
  {
    "id": 14,
    "text": "How can an administrator generate Missing Compliance Tasks?",
    "options": [
      "A. CI Class Manager",
      "B. CMDB Health Dashboard",
      "C. CMDB Workspace",
      "D. CMDB Data Manager"
    ],
    "correct": "B. CMDB Health Dashboard",
    "type": "single"
  },
  {
    "id": 15,
    "text": "A company notices duplicate CI records in the CMDB. What should they do?",
    "options": [
      "A. Create a data manager duplicate task",
      "B. Merge duplicate CI Reconciliation Rules",
      "C. Create de-duplication tasks manually and remediate each",
      "D. Configure and run a custom de-duplication background script"
    ],
    "correct": "A. Create a data manager duplicate task",
    "type": "single"
  },
  {
    "id": 16,
    "text": "A Windows administration team wants a grouping of CIs using CMDB groups. Which\nmethods can be used? (Choose 2 options)",
    "options": [
      "A. Tag-based queries",
      "B. Scripted queries",
      "C. Encoded queries",
      "D. Saved queries"
    ],
    "correct": "• A. Tag-based queries\n• C. Encoded queries",
    "type": "multiple"
  },
  {
    "id": 17,
    "text": "A CMDB Administrator seeks to understand the available tools for preventing, addressing,\nand remediating duplicate CIs. Drag and drop each feature with the corresponding\noutcome.\nAnswers:\n• Certification Tasks → Can be assigned to groups for resolving duplicate CIs\n• CMDB Health Dashboard Score → Offers insight into duplicate CIs within the CMDB\n• De-Duplication Tasks → Offers a solution to resolve de-duplication tasks in bulk\n• Duplicate CI Remediator → Provides a wizard to resolve de-duplication tasks\nindividually",
    "options": [],
    "correct": "",
    "type": "text"
  },
  {
    "id": 18,
    "text": "A Service Desk Manager wants to leverage the Unified Map to find active incidents or\nproblems for a selected CI. Which panel will give the manager visibility and details?",
    "options": [
      "A. Related items",
      "B. Application services",
      "C. Attributes",
      "D. Overview"
    ],
    "correct": "A. Related items",
    "type": "single"
  },
  {
    "id": 19,
    "text": "The CMDB Configuration Management team has successfully developed a healthy and\ntrusted CMDB. They have integrated discovered infrastructure, added manually reviewed\nnon-discoverable data, and made the CMDB service-aware using Service Mapping. How\nwill these improvements enhance the change management process? (Choose 2 options)",
    "options": [
      "A. Ensures that no changes result in service downtime, regardless of planning or execution",
      "B. Provides insight into the potential impact of the change",
      "C. Enables auto population of the assignment group field to dynamically route changes",
      "D. Automatically schedules and deploys changes without human review or approval"
    ],
    "correct": "• B. Provides insight into the potential impact of the change\n• C. Enables auto population of the assignment group field to dynamically route\nchanges",
    "type": "multiple"
  },
  {
    "id": 20,
    "text": "A Configuration Management team has decided to start using multisource CMDB\nidentification. Which identification engine property must be enabled?",
    "options": [
      "A. glide.identification_engine.multisource.enabled",
      "B. glide.identification_engine.multisource.cmdb_ci.enabled",
      "C. glide.identification_engine.multisource_non_cmdb_ci.enabled",
      "D. glide.identification_engine.multisourcequerymaxlimit"
    ],
    "correct": "A. glide.identification_engine.multisource.enabled",
    "type": "single"
  },
  {
    "id": 21,
    "text": "A CMDB administrator has taken over management of a foundational dataset and run\nHealthScan from the ServiceNow Store. Which feature will help the administrator resolve\nissues?",
    "options": [
      "A. Playbooks can automatically track common CMDB issues and output metrics",
      "B. AI/ML can be installed in the instance to automatically fix issues",
      "C. Knowledge can help analyze and fix issues"
    ],
    "correct": "C. Knowledge can help analyze and fix issues",
    "type": "single"
  },
  {
    "id": 22,
    "text": "A CMDB Administrator wants to ensure that only relevant CIs from managed classes will be\nshown on Incident, Problem, and Change records. Which checkbox needs to be checked in\nthe CI Class Manager?",
    "options": [
      "A. Principal Class",
      "B. Independent",
      "C. Main Record",
      "D. Extensible"
    ],
    "correct": "A. Principal Class",
    "type": "single"
  },
  {
    "id": 23,
    "text": "A CMDB administrator wants to ensure CSDM field mappings to work only with CMDB core\ntables. What is the next step to take after running the Enable Life Cycle field feature?",
    "options": [
      "A. Populate values in the Life Cycle Stage to match legacy values",
      "B. Resolve any incomplete field mappings identified in the Discrepancy Report",
      "C. Activate the CSDM Life Cycle field mappings"
    ],
    "correct": "B. Resolve any incomplete field mappings identified in the\nDiscrepancy Report",
    "type": "single"
  },
  {
    "id": 24,
    "text": "Drag the appropriate service to its definition\nAnswers:\n• Application Service → Logical representation of a deploy system or application stack\n• Technology Management Service (Technical Service) → Published to Service Owners\nand underpins one or more business or application services\n• Business Service → Published to Business Users and underpins one or more business\ncapabilities",
    "options": [],
    "correct": "",
    "type": "text"
  },
  {
    "id": 25,
    "text": "A configuration manager needs to restrict the number of classes available in a\nConfiguration Item reference field on an Incident form. How does the Manager set\nPrincipal Classes?",
    "options": [
      "A. By using the Principal Class attribute on the CI",
      "B. By using the Principal Class checkbox on the CMDB Workspace",
      "C. By using the Principal Class checkbox on the CI Class Manager's Attributes tab for a Class",
      "D. By using the Principal Class checkbox on the CI Class Manager's Basic Info tab for a Class"
    ],
    "correct": "D. By using the Principal Class checkbox on the CI Class Manager's\nBasic Info tab for a Class",
    "type": "single"
  },
  {
    "id": 26,
    "text": "A company has modeled their business applications and now wants to create affinity\ngroups of skills. Which ServiceNow capability can be used?",
    "options": [
      "A. API Management",
      "B. Service Capability",
      "C. Information Object",
      "D. Classification"
    ],
    "correct": "B. Service Capability",
    "type": "single"
  },
  {
    "id": 27,
    "text": "A customer wants to model their business applications and would like to capture different\ntypes of data that includes Personally Identifiable Information (PII) data. Which CMDB\nclass should be leveraged?",
    "options": [
      "A. API Component",
      "B. Business Capability",
      "C. Information Object",
      "D. Data Classification"
    ],
    "correct": "C. Information Object",
    "type": "single"
  },
  {
    "id": 28,
    "text": "How do CMDB management tools and features within the CMDB governance pillar help\norganizations manage CIs and improve service delivery? (Choose 2)",
    "options": [
      "A. Gain visibility and control",
      "B. Assist integration choices",
      "C. Reduced hardware costs",
      "D. Enhanced Service Management operations"
    ],
    "correct": "• A. Gain visibility and control\n• D. Enhanced Service Management operations",
    "type": "multiple"
  },
  {
    "id": 29,
    "text": "Under various baseline Data Manager policies, what condition must a CI meet before it can\nbe archived or deleted?",
    "options": [
      "A. Be fully operational and in use",
      "B. Be marked as critical",
      "C. Be retired and in end of life",
      "D. Be marked as inactive"
    ],
    "correct": "C. Be retired and in end of life",
    "type": "single"
  },
  {
    "id": 30,
    "text": "Why would a CMDB Manager use CMDB 360/Multisource CMDB?",
    "options": [
      "A. To identify CI attributes from multiple data sources",
      "B. To ingest data from multiple data sources using Service Graph Connector(s)",
      "C. To populate the CMDB from multiple data sources",
      "D. To ingest data from multiple data sources using Import Set(s)"
    ],
    "correct": "A. To identify CI attributes from multiple data sources",
    "type": "single"
  },
  {
    "id": 31,
    "text": "A health organization must track certain data (regulated patient information) and its\nrelation to Business Applications. Which action does CSDM recommend?\nrelationship to the Business Application",
    "options": [
      "A. Work with DB admins to classify data on each database and use relationships",
      "B. Create fields on the Business Application record for patient information",
      "C. Create an Information Object to represent the patient information and link it through a"
    ],
    "correct": "C. Create an Information Object to represent the patient information\nand link it through a relationship to the Business Application",
    "type": "single"
  },
  {
    "id": 32,
    "text": "During a CMDB implementation, a team member is tasked with ensuring the accuracy and\ncompleteness of CI data while maintaining data quality and resolving discrepancies.\nWhich role is responsible?",
    "options": [
      "A. Configuration Manager",
      "B. Service Owner",
      "C. CMDB Architect",
      "D. IT Asset Manager"
    ],
    "correct": "A. Configuration Manager",
    "type": "single"
  },
  {
    "id": 33,
    "text": "Benefits of using playbooks on the CMDB Data Foundation Dashboard (Choose 2)",
    "options": [
      "A. Offers automated scripts to resolve poorly performing metrics",
      "B. Offers remediation templates to improve poorly performing metrics",
      "C. Offers remediation options to address and improve poorly performing metrics",
      "D. Gives insight into the downstream impacts of poorly performing metrics"
    ],
    "correct": "• C. Offers remediation options to address and improve poorly performing metrics\n• D. Gives insight into the downstream impacts of poorly performing metrics",
    "type": "multiple"
  },
  {
    "id": 34,
    "text": "A CMDB Administrator needs to ingest relevant data from Microsoft SCCM into the CMDB.\nWhich ingestion method brings the fastest time to value?",
    "options": [
      "A. Import Sets",
      "B. Agent Client Collector",
      "C. IntegrationHub ETL",
      "D. Service Graph Connectors"
    ],
    "correct": "D. Service Graph Connectors",
    "type": "single"
  },
  {
    "id": 35,
    "text": "A CMDB Administrator needs insights into how their CMDB is configured according to\nServiceNow recommended practices. Which should be used?",
    "options": [
      "A. CMDB Workspace",
      "B. CMDB Data Foundation Dashboard",
      "C. CMDB Health Dashboard",
      "D. CMDB Data Manager"
    ],
    "correct": "B. CMDB Data Foundation Dashboard",
    "type": "single"
  },
  {
    "id": 36,
    "text": "A CMDB Administrator needs metrics on the alignment of product models, locations, and\nbusiness units with best practices. Which tab of the CMDB Data Foundations Dashboard\nprovides this information?",
    "options": [
      "A. Run",
      "B. Foundation",
      "C. Fix",
      "D. Work"
    ],
    "correct": "B. Foundation",
    "type": "single"
  },
  {
    "id": 37,
    "text": "Identification rule scenario\nThe identification rule table shows matching by:\nNo IP address rule exists.",
    "options": [
      "• CI1: Name matches an existing CI record",
      "• CI2: IP Address matches an existing CI record",
      "• serial number + serial number type",
      "• serial number",
      "• name",
      "• mac address + name"
    ],
    "correct": "A. CI1 will be updated with matching record and CI2 will be inserted as\nnew record",
    "type": "single"
  },
  {
    "id": 38,
    "text": "Benefit of the CMDB Data Foundation Dashboard",
    "options": [
      "A. Ability to resolve certification policy tasks",
      "B. Provides key health-related metrics to make decisions",
      "C. Ability to configure health-related metrics"
    ],
    "correct": "B. Provides key health-related metrics to make decisions",
    "type": "single"
  },
  {
    "id": 39,
    "text": "CMDB Query Builder question\nDesired outcome: display all operational CIs belonging to a specific application service.",
    "options": [],
    "correct": "B\nReason:\n• Add Application Service and Configuration Item classes\n• Configure relationship between classes\n• Define filters for application service name and operational status\n• Run query",
    "type": "single"
  },
  {
    "id": 40,
    "text": "How does Event Management benefit from a properly populated CMDB? (Choose 2)",
    "options": [
      "A. Mapped services provide visibility to users consuming the service",
      "B. Correlation of alerts to knowledge base articles",
      "C. Mapped services provide visibility to the business impact of an alert",
      "D. Binding of alerts to specific CIs"
    ],
    "correct": "• C. Mapped services provide visibility to the business impact of an alert\n• D. Binding of alerts to specific CIs",
    "type": "multiple"
  },
  {
    "id": 41,
    "text": "Where can a CMDB 360/Multisource CMDB Saved Query be viewed and created in CMDB\nWorkspace?",
    "options": [
      "A. Saved queries window on the Insights tab",
      "B. Saved queries window on the CMDB 360 tab",
      "C. CMDB Query Builder",
      "D. Coverage window on the CMDB 360 tab"
    ],
    "correct": "B. Saved queries window on the CMDB 360 tab",
    "type": "single"
  },
  {
    "id": 42,
    "text": "What types of documentation can be expected in a playbook? (Choose 2)",
    "options": [
      "A. Automated Remediations",
      "B. Root Cause",
      "C. Problem Overview",
      "D. Problem Analysis"
    ],
    "correct": "• C. Problem Overview\n• D. Problem Analysis",
    "type": "multiple"
  },
  {
    "id": 43,
    "text": "Automatically onboard newly discovered data sources into CSDM Technical Service\nGroups",
    "options": [
      "• A. Approval group",
      "• B. Change group",
      "• C. Support group",
      "• D. CMDB group"
    ],
    "correct": "C. Support group",
    "type": "single"
  },
  {
    "id": 44,
    "text": "Enterprise Architect wants to track enterprise capabilities. Which CSDM 5 domain is used?",
    "options": [
      "• A. Build and Integration (Build)",
      "• B. Design and Planning (Design)",
      "• C. Foundation",
      "• D. Service Consumption (Sell/Consume)",
      "• E. Service Delivery (Manage Technical)"
    ],
    "correct": "B. Design and Planning (Design)",
    "type": "single"
  },
  {
    "id": 45,
    "text": "Hospital CT Scanner catalog item used by doctors to schedule scans — which CSDM\ndomain should it map to?",
    "options": [
      "• A. Design and Planning",
      "• B. Service Consumption (Sell/Consume)",
      "• C. Service Delivery",
      "• D. Foundation",
      "• E. Build and Integration"
    ],
    "correct": "B. Service Consumption (Sell/Consume)",
    "type": "single"
  },
  {
    "id": 46,
    "text": "Lower-priority data source should update records after inactivity from higher-priority\nsource",
    "options": [
      "• A. Health Inclusion Rules",
      "• B. Identification Rules",
      "• C. Data Refresh Rules",
      "• D. Reconciliation Rules"
    ],
    "correct": "C. Data Refresh Rules",
    "type": "single"
  },
  {
    "id": 47,
    "text": "Business Service Offerings depending on Application Services — what CSDM stage maps\nthis relationship?",
    "options": [
      "• A. Fly",
      "• B. Walk",
      "• C. Crawl",
      "• D. Run",
      "• E. Foundation"
    ],
    "correct": "D. Run",
    "type": "single"
  },
  {
    "id": 48,
    "text": "Additional capabilities of Unified Map compared to Service Mapping map (Choose 2)",
    "options": [
      "• A. Map nodes can be filtered based on user preferences",
      "• B. Map can be zoomed in and out",
      "• C. Visibility to an application and the host it is installed on",
      "• D. Number of levels displayed on a map can be modified"
    ],
    "correct": "• A. Map nodes can be filtered based on user preferences\n• D. Number of levels displayed on a map can be modified",
    "type": "multiple"
  },
  {
    "id": 49,
    "text": "How are Health Inclusion Rules utilized by the IRE?",
    "options": [
      "• A. To narrow the scope of CIs included in the identification process",
      "• B. To reconcile specific attributes based on data sources",
      "• C. To reduce the data ingested into the CMDB"
    ],
    "correct": "A. To narrow the scope of CIs included in the identification process",
    "type": "single"
  },
  {
    "id": 50,
    "text": "Best practice prefix for all custom CMDB tables",
    "options": [
      "• A. u_ci_cmdb",
      "• B. ci_cmdb",
      "• C. u_cmdb_ci",
      "• D. cmdb_ci"
    ],
    "correct": "C. u_cmdb_ci",
    "type": "single"
  },
  {
    "id": 51,
    "text": "Managed By Group for CIs from this class\nGiven:\nQuestion asks specifically for Managed By Group.",
    "options": [
      "• CI Class Manager → Managed by Group = Enterprise IT Services",
      "• Technical Service Offering → Managed by Group = Windows Support",
      "• Change group = Change Management Team"
    ],
    "correct": "B. Windows Support",
    "type": "single"
  },
  {
    "id": 52,
    "text": "Relationship between an application and a server",
    "options": [
      "• A. Application > Used by::Uses > Server",
      "• B. Application > Runs on::Runs > Server",
      "• C. Application > Uses::Used by > Server",
      "• D. Application > Runs::Runs On > Server"
    ],
    "correct": "B. Application > Runs on::Runs > Server",
    "type": "single"
  },
  {
    "id": 53,
    "text": "Metrics on alignment of Technical Services and Technical Service Offerings with best\npractices — which CSDM Data Foundation Dashboard tab?",
    "options": [
      "• A. Walk",
      "• B. Crawl",
      "• C. Fly",
      "• D. Run"
    ],
    "correct": "D. Run",
    "type": "single"
  },
  {
    "id": 54,
    "text": "Preferred way to clean up CMDB duplicates",
    "options": [
      "• A. My Tasks in Application Navigator",
      "• B. The de-duplication dashboard on the CMDB workspace",
      "• C. The de-duplication task module"
    ],
    "correct": "B. The de-duplication dashboard on the CMDB workspace",
    "type": "single"
  },
  {
    "id": 55,
    "text": "Populate Assigned to field on Asset automatically from related Computer CI",
    "options": [
      "• Dot-walk field",
      "• Asset-CI Field Mapping module",
      "• Business Rule script"
    ],
    "correct": "B. Use the Asset-CI Field Mapping module to create a new rule to replicate the ‘Assigned to’\nvalue between the asset and associated CI",
    "type": "single"
  },
  {
    "id": 56,
    "text": "Unique Locations Result percentage is low — recommended remediation",
    "options": [
      "• A. Keep both locations",
      "• B. Delete duplicate without validation",
      "• C. Use Duplicate CI Remediator",
      "• D. Review both locations, update CIs with correct location and delete duplicate location"
    ],
    "correct": "D. Review both locations, update CIs with the correct location and\ndelete the duplicate location",
    "type": "single"
  },
  {
    "id": 57,
    "text": "Which field on Change Request auto-populates from selected CI referencing an\nappropriate change group?",
    "options": [
      "• A. Assignment Group",
      "• B. Support Group",
      "• C. Managed by Group",
      "• D. Assigned to",
      "• E. Change Group"
    ],
    "correct": "A. Assignment Group",
    "type": "single"
  },
  {
    "id": 58,
    "text": "Review specific field-to-field mappings for Service Graph Connector import",
    "options": [
      "• A. IntegrationHub ETL",
      "• B. Integration Hub",
      "• C. CMDB Integrations Dashboard"
    ],
    "correct": "C. CMDB Integrations Dashboard",
    "type": "single"
  },
  {
    "id": 59,
    "text": "Prevent CMDB Services without an owner using governance play",
    "options": [
      "• A. Make Managed by mandatory",
      "• B. Set default value on Service Owner",
      "• C. Make Owned by mandatory"
    ],
    "correct": "C. Make the field Owned by mandatory",
    "type": "single"
  },
  {
    "id": 60,
    "text": "Central location for attributes, IRE rules, and suggested relationships for classes",
    "options": [
      "• A. CI Identifiers",
      "• B. CI Class Manager",
      "• C. CMDB Data Manager",
      "• D. CMDB Workspace"
    ],
    "correct": "B. CI Class Manager",
    "type": "single"
  },
  {
    "id": 61,
    "text": "Default duration of the Staleness metric in CMDB Health Dashboard",
    "options": [
      "• A. 24 hours",
      "• B. 7 days",
      "• C. 60 days",
      "• D. 30 days"
    ],
    "correct": "D. 30 days",
    "type": "single"
  },
  {
    "id": 62,
    "text": "Configure recommended fields and generate task records when Support Group / Managed\nBy Group are missing for Linux servers",
    "options": [
      "• A. Dynamic CI groups and CMDB groups",
      "• B. CI Class Manager and Health Preferences",
      "• C. CMDB Workspace and Scheduled Jobs",
      "• D. Technical Service Offerings and Dynamic CI groups"
    ],
    "correct": "B. CI Class Manager and Health Preferences",
    "type": "single"
  },
  {
    "id": 63,
    "text": "Confirm that all servers exist — which Data Manager policy type?",
    "options": [
      "• A. Verification",
      "• B. Attestation",
      "• C. Certification",
      "• D. Promotion"
    ],
    "correct": "B. Attestation",
    "type": "single"
  },
  {
    "id": 64,
    "text": "Confirm that all servers in CMDB actually exist in the data center",
    "options": [
      "• A. Certification",
      "• B. Attestation",
      "• C. Retire",
      "• D. Archive",
      "• E. Delete"
    ],
    "correct": "A. Certification",
    "type": "single"
  },
  {
    "id": 65,
    "text": "Match the architecture/design to the management tool\n Correct mapping:\n• Organization-built solution using transform maps → Import Sets\n• Automated agent-based solution running patterns → Agent Client Collector\n• Automated agentless solution running patterns → ServiceNow Discovery\n• Third-party integrations from other vendors → Service Graph Connector\n• Pre-built store integration solutions that require minimal customization → Service\nGraph Connector",
    "options": [],
    "correct": "",
    "type": "text"
  },
  {
    "id": 66,
    "text": "Requirement for CMDB 360/Multisource CMDB reporting and analysis",
    "options": [
      "• A. Reconciliation rules configured",
      "• B. Authorized Service Graph Connector only",
      "• C. ServiceNow Discovery required",
      "• D. CI data must go through the IRE"
    ],
    "correct": "D. The CI data must go through the IRE",
    "type": "single"
  },
  {
    "id": 67,
    "text": "Need to verify that obsolete/non-useful data is removed",
    "options": [
      "• A. CMDB Data Manager",
      "• B. CMDB Health Dashboard",
      "• C. De-duplication Templates",
      "• D. CMDB and CSDM Data Foundations Dashboard",
      "• E. CI Class Manager"
    ],
    "correct": "A. CMDB Data Manager",
    "type": "single"
  },
  {
    "id": 68,
    "text": "Set a CI Class as a Principal Class — which CI Class Manager tab?",
    "options": [
      "• A. Class Info > Attributes",
      "• B. Health > Attributes",
      "• C. Class Info > Basic Info"
    ],
    "correct": "C. Class Info > Basic Info",
    "type": "single"
  },
  {
    "id": 69,
    "text": "Define a new CI class for new equipment while integrating properly with CMDB structure",
    "options": [
      "• A. Edit existing class",
      "• B. Use Service Catalog",
      "• C. Create class without inheritance",
      "• D. Create class with proper table inheritance"
    ],
    "correct": "D. Create a new CI class directly in the CI Class Manager and configure\nthe table inheritance to ensure it inherits from a relevant parent class",
    "type": "single"
  },
  {
    "id": 70,
    "text": "Choose 2 actions that can be initiated from CMDB Workspace",
    "options": [
      "• A. Execute ServiceNow Discovery",
      "• B. Create a new CMDB class",
      "• C. Remediate duplicate CI records",
      "• D. Create a CMDB Data Manager certification policy"
    ],
    "correct": "• C. Remediate duplicate CI records\n• D. Create a CMDB Data Manager certification policy",
    "type": "multiple"
  },
  {
    "id": 71,
    "text": "Where are de-duplication tasks located in CMDB Workspace?",
    "options": [
      "• A. Total status tile under My Work",
      "• B. Important actions tile under Home",
      "• C. CMDB feature adoption tile under Insights"
    ],
    "correct": "B. Important actions tile under the Home tab",
    "type": "single"
  },
  {
    "id": 72,
    "text": "Choose 2 characteristics/functions of IntegrationHub ETL",
    "options": [
      "• A. Performs discovery data collection",
      "• B. Integrates third-party data into CMDB or non-CMDB tables",
      "• C. Imports Microsoft SCCM/Intune data into CMDB",
      "• D. Uses the IRE to process and integrate data"
    ],
    "correct": "• B. Integrates third-party data into the CMDB or into non-CMDB tables\n• D. Uses the IRE to process and integrate data",
    "type": "multiple"
  },
  {
    "id": 73,
    "text": "Metric (Drop-down\nItem) Description (Target Area)\nDuplicate CMDB records that represent the same physical or logical asset\nmultiple times\nRequired Fields necessary to create or update a CI record in the CMDB\nOrphan CMDB records that no longer maintain their logical or physical\nrelationships with other CIs\nStale CMDB records that are no longer actively updated, but remain stored\nin the database\nRecommended Fields that support the accuracy, completeness, and usability of CI\nrecords in the CMDB\nAudit Actual values of specified fields are compared to the expected\nvalues defined in a template",
    "options": [],
    "correct": "",
    "type": "text"
  }
];
