
"""
MtaaSmart AI Complaint Classification Training Dataset.

Each example contains:
1. A sample community complaint.
2. Its correct complaint category.

The model will learn patterns from these examples.
"""

TRAINING_DATA = [

    # ROADS: Roads and Infrastructure
    ("There is a large pothole on the main road.", "ROADS"),
    ("The road is badly damaged and needs repair.", "ROADS"),
    ("A bridge has cracks and is unsafe.", "ROADS"),
    ("The road surface is broken.", "ROADS"),
    ("There is a damaged footpath in our estate.", "ROADS"),
    ("The street has deep potholes causing accidents.", "ROADS"),

    # WASTE: Waste Management
    ("Garbage has not been collected for two weeks.", "WASTE"),
    ("There is rubbish piling up near our homes.", "WASTE"),
    ("The public dustbins are overflowing.", "WASTE"),
    ("Illegal dumping is happening in our neighbourhood.", "WASTE"),
    ("Waste is scattered all over the street.", "WASTE"),
    ("The garbage collection truck has not arrived.", "WASTE"),

    # WATER: Water and Sanitation
    ("There is no water supply in our area.", "WATER"),
    ("A water pipe has burst near our building.", "WATER"),
    ("We have had a water shortage for several days.", "WATER"),
    ("The tap water is dirty and unsafe.", "WATER"),
    ("There is a leaking water pipe.", "WATER"),
    ("Our estate has not received running water.", "WATER"),

    # DRAINAGE: Drainage and Sewerage
    ("The drainage system is blocked.", "DRAINAGE"),
    ("Sewage is flowing into the street.", "DRAINAGE"),
    ("The drainage channels are overflowing.", "DRAINAGE"),
    ("There is stagnant water in the drainage ditch.", "DRAINAGE"),
    ("The sewer line is leaking.", "DRAINAGE"),
    ("Flood water cannot drain because the channels are blocked.", "DRAINAGE"),

    # HEALTH: Public Health
    ("There is a suspected cholera outbreak in our area.", "HEALTH"),
    ("The public clinic lacks essential medicines.", "HEALTH"),
    ("There are many mosquitoes breeding near our homes.", "HEALTH"),
    ("A restaurant is operating in unhygienic conditions.", "HEALTH"),
    ("There is a public health hazard in the market.", "HEALTH"),
    ("The community needs urgent disease prevention services.", "HEALTH"),

    # LIGHTING: Street Lighting and Electricity
    ("The street lights are not working.", "LIGHTING"),
    ("There is no lighting along the main road at night.", "LIGHTING"),
    ("A street lamp has been damaged.", "LIGHTING"),
    ("The public lighting system is faulty.", "LIGHTING"),
    ("Our estate is dark because the street lights are off.", "LIGHTING"),
    ("An electric streetlight pole is damaged.", "LIGHTING"),

    # ENVIRONMENT: Environment and Parks
    ("Trees are being cut down illegally.", "ENVIRONMENT"),
    ("The public park is poorly maintained.", "ENVIRONMENT"),
    ("There is pollution in the local river.", "ENVIRONMENT"),
    ("An open green space has been neglected.", "ENVIRONMENT"),
    ("Illegal destruction of trees is happening.", "ENVIRONMENT"),
    ("The community park needs environmental maintenance.", "ENVIRONMENT"),

    # OTHER: Other community complaints
    ("A public notice board has been vandalised.", "OTHER"),
    ("There is a damaged public facility.", "OTHER"),
    ("I want to report an issue that does not fit other categories.", "OTHER"),
    ("A public community building needs attention.", "OTHER"),
    ("There is a problem with a municipal service.", "OTHER"),
    ("Please investigate this general community concern.", "OTHER"),
]
