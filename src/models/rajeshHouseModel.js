import mongoose from "mongoose";

const directionSchema = new mongoose.Schema({
    north1: { type: String, default: "" },
    east1: { type: String, default: "" },
    south1: { type: String, default: "" },  
    west1: { type: String, default: "" },
    north2: { type: String, default: "" },
    east2: { type: String, default: "" },
    south2: { type: String, default: "" },
    west2: { type: String, default: "" }
}, { _id: false });

const coordinateSchema = new mongoose.Schema({
    latitude: { type: String, default: "" },
    longitude: { type: String, default: "" }
}, { _id: false });

const photoSchema = new mongoose.Schema({
    elevationImages: [String],
    siteImages: [String]
}, { _id: false });

const pdfDetailsSchema = new mongoose.Schema({
    // CHECKLIST OF DOCUMENT
    checklist_Letterofintention: { type: String, default: "" },
    checklist_SiteDeedsConverance: { type: String, default: "" },
    checklist_ADU_LST: { type: String, default: "" },
    checklist_AgreementtosaleBuildingPermission: { type: String, default: "" },
    checklist_AppropriatedUsedPropertyTaxDetails: { type: String, default: "" },
    checklist_MortgageDocumentations: { type: String, default: "" },
    checklist_MarketAnalysisLandandVillageName: { type: String, default: "" },
    checklist_PlotNumberGrievanceSheet: { type: String, default: "" },
    checklist_AreasurveynumberAsignedtotheSite: { type: String, default: "" },
    checklist_BullingpermissionPhotoIdentiifcationSizeofPropertyDemarcation: { type: String, default: "" },
    checklist_FencingPropertyProprietaryProprietDemarcation: { type: String, default: "" },
    checklist_GatewayPhotographPhotoIdentifcationAreaPropertyDemarcation: { type: String, default: "" },
    checklist_MainhobbillSummeriesPropertyProprietaryPropriertor: { type: String, default: "" },
    checklist_PropertyProprietaryProprietDemarcation: { type: String, default: "" },
    checklist_LandRegisterPropertyPropertyDescription: { type: String, default: "" },
    checklist_PropertyexperienceOtherProprietary: { type: String, default: "" },
    checklist_SeparatelyenclosedPropertySeparatelyUsedAsPrivateProperty: { type: String, default: "" },
    checklist_PropertyexperiencedOrieralturedpropiedltureOrieralted: { type: String, default: "" },
    
    // CHARACTERISTICS OF LOCALITY
    characteristicOfLocality: { type: String, default: "" },
    classificationOfLocality: { type: String, default: "" },
    developmentSurroundingarea: { type: String, default: "" },
    developmentPossibilityFutureCommercialMarketLike: { type: String, default: "" },
    developmentFootholdMarketScopeBuilding: { type: String, default: "" },
    developmentFossilusMarcetcombinedMarketConditions: { type: String, default: "" },
    developmentLeveloflandBuilding: { type: String, default: "" },
    developmentShapeoflandi: { type: String, default: "" },
    developmentTypeofBuildingComplex: { type: String, default: "" },
    developmentUseLandConstructionlocalised: { type: String, default: "" },
    developmentLandapprovalavailableLandApprovalavailable: { type: String, default: "" },
    developmentYes: { type: String, default: "" },
    developmentBoundariesroadAvailable: { type: String, default: "" },
    developmentC2Notavailable: { type: String, default: "" },
    
    // PART A - MARKET VALUE DETAILS
    part_A_landarea_SqYd: { type: String, default: "" },
    part_A_rateSqYd: { type: String, default: "" },
    part_A_totalConstructionCost: { type: String, default: "" },
    part_A_detailsAlongChangingAccordingtoProperty: { type: String, default: "" },
    part_A_detailsofLandandValueofLand: { type: String, default: "" },
    
    // PART B - CONSTRUCTION ANALYSIS
    part_B_areaDetails_SqM: { type: String, default: "" },
    part_B_areaDetails_SqYd: { type: String, default: "" },
    part_B_measurementBasisArea_SqYd: { type: String, default: "" },
    part_B_measurementBasisHeight_SqYd: { type: String, default: "" },
    part_B_pipeNumber: { type: String, default: "" },
    part_B_surveyNumberofLand: { type: String, default: "" },
    part_B_existenceOfRoadAvailable: { type: String, default: "" },
    part_B_treeCountPropertyDetails: { type: String, default: "" },
    part_B_yearConstructionBuilding: { type: String, default: "" },
    part_B_plotShapeAndCondition: { type: String, default: "" },
    part_B_conditionOfPlot: { type: String, default: "" },
    part_B_conditionOfBuildingStructure: { type: String, default: "" },
    part_B_generalConditionInteriorExterior: { type: String, default: "" },
    part_B_existencePowerAvailable: { type: String, default: "" },
    part_B_existenceWaterAvailable: { type: String, default: "" },
    part_B_interiorExteriorPoorCondition: { type: String, default: "" },
    
    // CHARACTERISTICS OF LOCALITY - DETAILED
    locality_cityTownOrVillage: { type: String, default: "" },
    locality_residentialArea: { type: String, default: "" },
    locality_commercialArea: { type: String, default: "" },
    locality_classificationArea: { type: String, default: "" },
    locality_highMiddleRuralType: { type: String, default: "" },
    locality_unionSectorCommunityLocationDetails: { type: String, default: "" },
    locality_municipalCorporationCommercialLocationDetails: { type: String, default: "" },
    locality_governmentSector: { type: String, default: "" },
    locality_areaLocality_ImpactOnProperty: { type: String, default: "" },
    locality_agricultureLandAllowedPropertyCommercialUse: { type: String, default: "" },
    locality_restrictionsOnPropertyFuture: { type: String, default: "" },
    locality_interestOfPropertyScopeForBuilding: { type: String, default: "" },
    locality_scopePropertyForBuilding: { type: String, default: "" },
    
    // LEVEL OF BUILDING (VALUATION BUILDING)
    building_estimatedValueOfLand: { type: String, default: "" },
    building_typeOfBuildingDetails: { type: String, default: "" },
    building_typeOfConstructionDetails: { type: String, default: "" },
    building_yearOfConstructionBuilding: { type: String, default: "" },
    building_numberOfFloorAreaDetails: { type: String, default: "" },
    building_dimensionsOfBuiltArea: { type: String, default: "" },
    building_binAreaSize: { type: String, default: "" },
    building_conditionOfTheBuildingDetails: { type: String, default: "" },
    building_conditionExcellent: { type: String, default: "" },
    building_conditionGood: { type: String, default: "" },
    building_conditionNormal: { type: String, default: "" },
    building_conditionPoor: { type: String, default: "" },
    
    // PROPERTY SHAPE & UTILITIES
    property_wherePropertyLocated: { type: String, default: "" },
    property_propertyOccupiedBy: { type: String, default: "" },
    property_buildingFootprintDetails: { type: String, default: "" },
    property_buildingElevationDetails: { type: String, default: "" },
    property_buildingSurroundingAreaDetails: { type: String, default: "" },
    property_buildingTypeOfConstructionDetails: { type: String, default: "" },
    property_buildingNoOfFloorsDetails: { type: String, default: "" },
    property_buildingNoOfBedroomsDetails: { type: String, default: "" },
    property_distressedSalesPropertyCondition: { type: String, default: "" },
    property_shelterCondition: { type: String, default: "" },
    
    // BOUNDARY & ACCESS
    boundary_boundaryConditionDetails: { type: String, default: "" },
    boundary_roadAvailableDetails: { type: String, default: "" },
    boundary_roadWidthDetails: { type: String, default: "" },
    boundary_approachableTypeOfRoad: { type: String, default: "" },
    boundary_typeOfRoadAccessible: { type: String, default: "" },
    boundary_roadAccessibilityDetails: { type: String, default: "" },
    
    // ENCROACHMENTS & ISSUES
    encroachment_underGroundSewerageSystemArea: { type: String, default: "" },
    encroachment_restrictionsWaterPointing: { type: String, default: "" },
    
    // VALUATION DETAILS
    valuation_appreciationProperty: { type: String, default: "" },
    valuation_depreciation: { type: String, default: "" },
    valuation_distressSale: { type: String, default: "" },
    valuation_interimValueProperty: { type: String, default: "" },
    
    // CERTIFICATE OF VALUATION
    certificate_certificateNumber: { type: String, default: "" },
    certificate_dateOfValuation: { type: String, default: "" },
    certificate_appraiserName: { type: String, default: "" },
    certificate_appraiserLicense: { type: String, default: "" },
    
    // PROPERTY AT A GLANCE
    propertyGlance_applicant: { type: String, default: "" },
    propertyGlance_valuationDrawValue: { type: String, default: "" },
    propertyGlance_purposeOfValuation: { type: String, default: "" },
    propertyGlance_nameOfOwner: { type: String, default: "" },
    propertyGlance_propertyAddress: { type: String, default: "" },
    propertyGlance_briefDescriptionProperty: { type: String, default: "" },
    
    // MARKET VALUE DETAILS
    market_totalPlotArea_SqYd: { type: String, default: "" },
    market_totalPlotArea_SqM: { type: String, default: "" },
    market_ratePerSqYd: { type: String, default: "" },
    market_ratePerSqM: { type: String, default: "" },
    market_ratePerSqft: { type: String, default: "" },
    market_rateSqm: { type: String, default: "" },
    market_totalMarketValue: { type: String, default: "" },
    market_totalMarketValueInWords: { type: String, default: "" },
    market_marketValue: { type: String, default: "" },
    market_pricePerSqft: { type: String, default: "" },
    market_marketDemand: { type: String, default: "" },
    market_investmentPotential: { type: String, default: "" },
    market_marketValuePerSqft: { type: String, default: "" },
    market_distressValuePerSqft: { type: String, default: "" },
    market_loanValuePerSqft: { type: String, default: "" },
    
    // LOAN DETAILS
    loan_loanAmount: { type: String, default: "" },
    loan_loanToValueRatio: { type: String, default: "" },
    loan_loanValueTotal: { type: String, default: "" },
    
    // SITE DESCRIPTION
    site_siteDescription: { type: String, default: "" },
    site_locationProximity: { type: String, default: "" },
    site_accessibilityDetails: { type: String, default: "" },
    
    // STRUCTURE & CONDITION
    structure_structureType: { type: String, default: "" },
    structure_conditionOfBuilding: { type: String, default: "" },
    structure_maintenanceStatus: { type: String, default: "" },
    
    // AREA MEASUREMENT
    area_carpetArea: { type: String, default: "" },
    area_builtUpArea: { type: String, default: "" },
    area_plotArea: { type: String, default: "" },
    area_totalBuiltUpArea: { type: String, default: "" },
    area_balconyArea: { type: String, default: "" },
    
    // AMENITIES & FACILITIES
    amenities_electricity: { type: String, default: "" },
    amenities_waterSupply: { type: String, default: "" },
    amenities_sewerage: { type: String, default: "" },
    amenities_carParking: { type: String, default: "" },
    
    // CONSTRUCTION DETAILS
    construction_foundationType: { type: String, default: "" },
    construction_roofType: { type: String, default: "" },
    construction_floorsInBuilding: { type: String, default: "" },
    construction_totalConstructionCost: { type: String, default: "" },
    construction_groundFloor: { type: String, default: "" },
    construction_firstFloor: { type: String, default: "" },
    construction_secondFloor: { type: String, default: "" },
    construction_thirdFloor: { type: String, default: "" },
    construction_otherFloors: { type: String, default: "" },
    
    // OBSERVED ISSUES & REMARKS
    issues_majorIssuesObserved: { type: String, default: "" },
    issues_minorRepairsNeeded: { type: String, default: "" },
    issues_specialRemarks: { type: String, default: "" },
    issues_specialRemarksAboutValuation: { type: String, default: "" },
    
    // APPRAISER OBSERVATIONS
    appraiser_observationsByAppraiser: { type: String, default: "" },
    appraiser_futureGrowthPotential: { type: String, default: "" },
    appraiser_riskFactors: { type: String, default: "" },
    
    // DOCUMENT UPLOAD EVIDENCE
    documents_certificateOfValuationFile: { type: String, default: "" },
    documents_propertyPhotographsFile: { type: String, default: "" },
    documents_propertyDocumentsFile: { type: String, default: "" },
    documents_otherDocumentsFile: { type: String, default: "" },
    
    // SPECIFICATION DETAILS
    specification_specifications: { type: String, default: "" },
    specification_additionalInformation: { type: String, default: "" },
    specification_notesAndComments: { type: String, default: "" },
    
    // STATUS & DATES
    status_valuationStatus: { type: String, default: "" },
    status_valuationApprovedDate: { type: String, default: "" },
    status_valuationRejectedDate: { type: String, default: "" },
    status_valuationRevisedDate: { type: String, default: "" },
    status_dateOfValuationReport: { type: String, default: "" },
    status_placeOfValuation: { type: String, default: "" },
    
    // CONSTRUCTION COST ANALYSIS
    costAnalysis_areaSecurityQuantum: { type: String, default: "" },
    costAnalysis_lossPlotArea: { type: String, default: "" },
    costAnalysis_lossStoreRoom: { type: String, default: "" },
    costAnalysis_lossDoubleQuantum: { type: String, default: "" },
    costAnalysis_lossgranary: { type: String, default: "" },
    costAnalysis_lossquartersquare: { type: String, default: "" },
    costAnalysis_lossGTRoomArea: { type: String, default: "" },
    costAnalysis_lossWall: { type: String, default: "" },
    costAnalysis_lossOffice1: { type: String, default: "" },
    costAnalysis_lossWallRoom: { type: String, default: "" },
    costAnalysis_lossOffice2: { type: String, default: "" },
    costAnalysis_lossShelteredArea: { type: String, default: "" },
    costAnalysis_lossShed3UKold: { type: String, default: "" },
    costAnalysis_lossShed3UKold2: { type: String, default: "" },
    costAnalysis_lossShed3UKold3: { type: String, default: "" },
    costAnalysis_totalarea_sqft: { type: String, default: "" },
    costAnalysis_totalamountin_Rs: { type: String, default: "" },
    costAnalysis_sqYdrate: { type: String, default: "" },
    costAnalysis_ratedetailsChange_sqft: { type: String, default: "" },
    
    // CONSTRUCTION COST VALUES
    constructionValues_rateValue_SQM: { type: String, default: "" },
    constructionValues_estimatedValues_sqft: { type: String, default: "" },
    constructionValues_areaSqft: { type: String, default: "" },
    constructionValues_areaSqM: { type: String, default: "" },
    constructionValues_estimatedValueSqYd: { type: String, default: "" },
    
    // FINAL VALUATION SUMMARY
    finalValuation_estimatedValueOfBuild: { type: String, default: "" },
    finalValuation_estimatedValueOfBuilding: { type: String, default: "" },
    finalValuation_totalValueOfProperty: { type: String, default: "" },
    finalValuation_totalValueInWords: { type: String, default: "" },
    finalValuation_distressValue: { type: String, default: "" },
    finalValuation_loanValue: { type: String, default: "" },
    
    // APPRAISER & CERTIFICATION
    appraisal_appraiserSignature: { type: String, default: "" },
    appraisal_appraiserStampDate: { type: String, default: "" },
    appraisal_dateOfValuationReport: { type: String, default: "" },
    appraisal_placeOfValuation: { type: String, default: "" },
    
    // PROPERTY ANALYSIS & VALUES (From Part B)
    analysisProperty_propertyUseDetails: { type: String, default: "" },
    analysisProperty_approvedUseByIndustrialArea: { type: String, default: "" },
    analysisProperty_approvedUseByMunicipalCorporation: { type: String, default: "" },
    analysisProperty_approvedUseByMunicipalBody: { type: String, default: "" },
    analysisProperty_approvedUseByRailway: { type: String, default: "" },
    analysisProperty_approvedUseByAirport: { type: String, default: "" },

    // ADDITIONAL LOCATION & IDENTIFICATION
    location_laneNumber: { type: String, default: "" },
    location_latitude: { type: String, default: "" },
    location_longitude: { type: String, default: "" },
    location_areaName: { type: String, default: "" },
    location_landmarkOrProximity: { type: String, default: "" },
    location_plotOrBlockNumber: { type: String, default: "" },
    location_surveyNumber: { type: String, default: "" },
    location_villageOrTown: { type: String, default: "" },
    location_district: { type: String, default: "" },
    location_state: { type: String, default: "" },
    location_postalCode: { type: String, default: "" },

    // VALUATION CHECKLIST (Yes/No Matrix)
    checklist_propertyConstructedOnAgricultureLand: { type: String, default: "" },
    checklist_wouldAccessProperLy: { type: String, default: "" },
    checklist_surroundingAreaSurvivalingBuilding: { type: String, default: "" },
    checklist_noWithinTwoHundredMters: { type: String, default: "" },
    checklist_availablewithinSiteLimitMark: { type: String, default: "" },
    checklist_levelledProperty: { type: String, default: "" },
    checklist_irregularShapeProperty: { type: String, default: "" },
    checklist_useLandConstructionlocalized: { type: String, default: "" },
    checklist_landApprovalAvailableFromConcernedAuthority: { type: String, default: "" },
    checklist_approvalAvailable: { type: String, default: "" },
    checklist_anyBoundariesRoadAvailable: { type: String, default: "" },
    checklist_c2NotAvailableOnSite: { type: String, default: "" },
    checklist_yesUndergroundSewerageSystem: { type: String, default: "" },
    checklist_restrictionsWaterConnectPublicSewerageSystem: { type: String, default: "" },
    checklist_lockGateInPropertyOrAnyRestriction: { type: String, default: "" },
    checklist_waterProvenSewerage: { type: String, default: "" },
    checklist_undergroundSewageSystem: { type: String, default: "" },

    // PART C - VALUATION (Detailed)
    partC_valuationOfBuilding: { type: String, default: "" },
    partC_federalDetailsOfBuildingConstruction: { type: String, default: "" },
    partC_typeOfBuildingConstruction: { type: String, default: "" },
    partC_constructionLocalBuilding: { type: String, default: "" },
    partC_yearOfConstructionBuilding: { type: String, default: "" },
    partC_numberOfFloorsAreaProperty: { type: String, default: "" },
    partC_briefAreaUsageOfEachFloor: { type: String, default: "" },
    partC_planAreaOfEachFloor: { type: String, default: "" },
    partC_conditionOfTheBuildingValueCondition: { type: String, default: "" },
    partC_existenceOfElectricalPower: { type: String, default: "" },
    partC_existenceOfWaterSupply: { type: String, default: "" },
    partC_existenceOfSewerageSystem: { type: String, default: "" },
    partC_interiorExteriorPoorCondition: { type: String, default: "" },

    // DEPRECIATION & VALUATION FACTORS
    depreciation_physicalDepreciation: { type: String, default: "" },
    depreciation_functionalDepreciation: { type: String, default: "" },
    depreciation_externalDepreciation: { type: String, default: "" },
    depreciation_totalDepreciation: { type: String, default: "" },
    depreciation_percentageDepreciation: { type: String, default: "" },

    // DISTRESS & LOAN VALUES
    value_marketValue: { type: String, default: "" },
    value_distressValue: { type: String, default: "" },
    value_loanValue: { type: String, default: "" },
    value_marketValueInWords: { type: String, default: "" },
    value_distressValueInWords: { type: String, default: "" },
    value_loanValueInWords: { type: String, default: "" },

    // REMARKS & OBSERVATIONS SECTION
    remarks_generalRemarks: { type: String, default: "" },
    remarks_aboutProperty: { type: String, default: "" },
    remarks_approvedUseOfProperty: { type: String, default: "" },
    remarks_datingFutureEnhancement: { type: String, default: "" },
    remarks_futureGrowthPotential: { type: String, default: "" },
    remarks_riskFactors: { type: String, default: "" },
    remarks_specialNotesAndObservations: { type: String, default: "" },

    // DOCUMENT VALIDATION & CERTIFICATION DETAILS
    validation_dateOfInspection: { type: String, default: "" },
    validation_dateOfDocumentedValidation: { type: String, default: "" },
    validation_certificateOfValuationFile: { type: String, default: "" },
    validation_validationApprovedDate: { type: String, default: "" },
    validation_validationRejectedDate: { type: String, default: "" },

    // BANK & INSURANCE MANDATE DATA
    mandate_bankName: { type: String, default: "" },
    mandate_bankGuidelinesForValuation: { type: String, default: "" },
    mandate_insuranceValuationMandates: { type: String, default: "" },
    mandate_valuationPurpose: { type: String, default: "" },

    // QR CODE & DIGITAL SIGNATURE
    digital_qrCodeGenerated: { type: String, default: "" },
    digital_qrCodeLink: { type: String, default: "" },
    digital_appraiserDigitalSignature: { type: String, default: "" },
    digital_reportVersion: { type: String, default: "" },

    // VALUATION REPORT HEADER
    report_comfinancePrice: { type: String, default: "" },
    report_dateOfInspection: { type: String, default: "" },
    report_dateOfDocumentProducedSal: { type: String, default: "" },
    report_seedNo: { type: String, default: "" },
    report_seedNo_2: { type: String, default: "" },
    
    // FINANCIAL ASSISTANCE
    financial_confirmFinancePrice: { type: String, default: "" },
    financial_totalCost: { type: String, default: "" },
    
    // AREA ANALYSIS
    area_analysis_squareArea: { type: String, default: "" },
    area_analysis_ratePerSqft: { type: String, default: "" },
    area_analysis_totalRate: { type: String, default: "" },
    
    // RATE AND DEPRECIATION
    rate_oldPrice: { type: String, default: "" },
    rate_depreciation: { type: String, default: "" },
    rate_ageOfBuilding: { type: String, default: "" },
    
    // PROPERTY DETAILS EXTENDED
    property_sqft: { type: String, default: "" },
    property_ratePerSqft: { type: String, default: "" },
    property_costAnalysisPerSqft: { type: String, default: "" },
    property_detailsOfValueOfProperty: { type: String, default: "" },
    
    // METHOD APPLIED
    method_pricingModel: { type: String, default: "" },
    method_comparisonMethod: { type: String, default: "" },
    method_costMethod: { type: String, default: "" },
    
    // LANDMARK & UTILITIES
    landmark_landmarkOrProximity: { type: String, default: "" },
    landmark_approachableRoad: { type: String, default: "" },
    landmark_roadsideAvailability: { type: String, default: "" },
    
    // CONSTRUCTION DETAILS PART B
    constructionPartB_glassDetails: { type: String, default: "" },
    constructionPartB_northSouth: { type: String, default: "" },
    constructionPartB_eastWest: { type: String, default: "" },
    constructionPartB_totalLengthAndBreadth: { type: String, default: "" },
    constructionPartB_estimatedAreaOfPlot: { type: String, default: "" },
    
    // GUARDIANS VALUATION SECTION
    guardians_toBank: { type: String, default: "" },
    guardians_stateBank: { type: String, default: "" },
    guardians_AmunicipialCorporation: { type: String, default: "" },
    guardians_dateIncertioninValuation: { type: String, default: "" },
    guardians_coverageDocumentation: { type: String, default: "" },
    
    // VALUATION REPORT DETAILS
    valuationReport_confirmFinancePrice: { type: String, default: "" },
    valuationReport_dateOfInspection: { type: String, default: "" },
    valuationReport_dateOfDocumentProducedSal: { type: String, default: "" },
    valuationReport_seedNo: { type: String, default: "" },
    valuationReport_seedNo_2: { type: String, default: "" },
    
    // CONSTRUCTION COST EXTENDED
    constructionCost_ratePerSqft: { type: String, default: "" },
    constructionCost_areaInSqft: { type: String, default: "" },
    constructionCost_totalConstructionCost: { type: String, default: "" },
    
    // PLOT DETAILS
    plot_sqftArea: { type: String, default: "" },
    plot_roadAccess: { type: String, default: "" },
    plot_boundaries: { type: String, default: "" },
    plot_utilities: { type: String, default: "" },
    
    // VALUATION ANALYSIS
    valuationAnalysis_methodApplied: { type: String, default: "" },
    valuationAnalysis_costApproach: { type: String, default: "" },
    valuationAnalysis_comparisonApproach: { type: String, default: "" },
    valuationAnalysis_incomeApproach: { type: String, default: "" },
    
    // DEPRECIATION DETAILS
    depreciationDetails_physicalDeteriorationPercentage: { type: String, default: "" },
    depreciationDetails_functionalObsolescence: { type: String, default: "" },
    depreciationDetails_externalFactors: { type: String, default: "" },
    depreciationDetails_totalDepreciationPercentage: { type: String, default: "" },
    
    // FINAL VALUES
    finalValue_marketValue: { type: String, default: "" },
    finalValue_distressValue: { type: String, default: "" },
    finalValue_loanValue: { type: String, default: "" },
    finalValue_marketValueInWords: { type: String, default: "" },
    finalValue_distressValueInWords: { type: String, default: "" },
    finalValue_loanValueInWords: { type: String, default: "" },
    
    // CERTIFICATION & VALIDATION
    certification_appraiserName: { type: String, default: "" },
    certification_appraiserLicense: { type: String, default: "" },
    certification_dateOfValuation: { type: String, default: "" },
    certification_placeOfValuation: { type: String, default: "" },
    certification_appraiserSignature: { type: String, default: "" },
    certification_stampDate: { type: String, default: "" },
    
    // ADDITIONAL IDENTIFICATION
    identification_plotNumber: { type: String, default: "" },
    identification_surveyNumber: { type: String, default: "" },
    identification_villageOrTown: { type: String, default: "" },
    identification_district: { type: String, default: "" },
    identification_state: { type: String, default: "" },
    identification_postalCode: { type: String, default: "" },
    
    // BUILDING CHARACTERISTICS
    buildingChar_typeOfBuilding: { type: String, default: "" },
    buildingChar_yearOfConstruction: { type: String, default: "" },
    buildingChar_numberOfFloors: { type: String, default: "" },
    buildingChar_numberOfRooms: { type: String, default: "" },
    buildingChar_conditionOfBuilding: { type: String, default: "" },

    }, { _id: false });


const rajeshHouseSchema = new mongoose.Schema({
    clientId: { type: String, required: true, index: true },
    uniqueId: { type: String, required: true, sparse: true },
    username: { type: String, required: true },
    dateTime: { type: String, required: true },
    day: { type: String, required: true },
    bankName: { type: String, required: true },
    city: { type: String, required: true },
    clientName: { type: String, required: true },
    mobileNumber: { type: String, required: true },
    address: { type: String, required: true },
    payment: { type: String, required: true },
    collectedBy: { type: String, default: "" },
    dsa: { type: String, required: true },
    customDsa: { type: String, default: "" },
    engineerName: { type: String, required: true, default: "" },
    customEngineerName: { type: String, default: "" },
    notes: { type: String, default: "" },
    selectedForm: { type: String, default: null },
    elevation: { type: String, default: "" },
    directions: { type: directionSchema, default: () => ({}) },
    coordinates: { type: coordinateSchema, default: () => ({}) },
    propertyImages: [mongoose.Schema.Types.Mixed],
    locationImages: [mongoose.Schema.Types.Mixed],
    documentPreviews: [mongoose.Schema.Types.Mixed],
    areaImages: { type: mongoose.Schema.Types.Mixed, default: () => ({}) },
    photos: { type: photoSchema, default: () => ({}) },
    status: {
        type: String,
        enum: ["pending", "on-progress", "approved", "rejected", "rework"],
        default: "pending"
    },
    managerFeedback: { type: String, default: "" },
    submittedByManager: { type: Boolean, default: false },
    lastUpdatedBy: { type: String, default: "" },
    lastUpdatedByRole: { type: String, default: "" },
    pdfDetails: { type: pdfDetailsSchema, default: () => ({}) },
    customBankName: { type: String, default: "" },
    customCity: { type: String, default: "" },
    reworkComments: { type: String, default: "" },
    reworkRequestedBy: { type: String, default: "" },
    reworkRequestedAt: { type: Date, default: null },
    reworkRequestedByRole: { type: String, default: "" },
    lastUpdatedAt: { type: Date, default: Date.now },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

rajeshHouseSchema.index({ clientId: 1, uniqueId: 1 }, { unique: true, sparse: true });


const RajeshHouseModel = mongoose.model("RajeshHouse", rajeshHouseSchema);
export default RajeshHouseModel;
