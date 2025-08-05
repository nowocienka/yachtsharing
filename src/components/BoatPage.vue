<script>

    import Button from 'primevue/button';
    import "bootstrap/dist/css/bootstrap.css";
    import moment from "moment";
    import DatePicker from "./DatePicker.vue"; 
    import Accordion from 'primevue/accordion';
    import AccordionPanel from 'primevue/accordionpanel';
    import AccordionHeader from 'primevue/accordionheader';
    import AccordionContent from 'primevue/accordioncontent';

    import { ref, watch } from 'vue'

    let distanceFromTop = ref(window.scrollY)

    
    export default {
        name: "boatPage",

        components:{
            Button,
            HelloWorld: DatePicker,
            Accordion,
            AccordionPanel,
            AccordionHeader,
            AccordionContent,

        },
        data() {
    return {
      show: {
        calendar: false,

      },
      todayDt: moment(),
      firstDt: moment().subtract(8, "M"),
      selectedDate: [
        moment().subtract(7, "days").startOf("day"),
        moment().endOf("day"),
      ],
      disabledFromTo: {
        from: moment("2022-07-01"),
        to: moment("2022-07-21"),
      },
      
    };
    
  },
  computed: {

    disabledDates() {
      let dt = [];
      let sd = moment("2022-10-22").startOf();
      let ed = moment("2022-11-02").startOf();
      while (sd.isSameOrBefore(ed)) {
        dt.push(sd.clone());
        sd.add(1, "days");
      }
      return dt;
    },
  },
  methods: {
    showCalendar() {
      this.show.calendar = !this.show.calendar;
    },
    onScroll(e) {
        console.log(window.scrollY)
        if(window.scrollY > 600){
            document.getElementById("priceComponentCnt").classList.add("priceFixed")
        } else {
            document.getElementById("priceComponentCnt").classList.remove("priceFixed")
        }
    }

  },

  mounted() {
    window.addEventListener("scroll", this.onScroll)
  },
  beforeDestroy() {
    window.removeEventListener("scroll", this.onScroll)
  }
}

    
</script>

<template>
<div class="boatPageMainCnt">
<div class="topCnt">
<div class="topTitle">
    Yacht charter in Ibiza - Luxury Yacht - Marina Ibiza (2021)
</div>
<div class="topFeatures">

</div>
</div>
<div class="slider">
    <div class="sliderLeft picture"></div>
    <div class="sliderRight">
        <div class="rightFirst picture"></div>
        <div class="rightSecond picture"></div>
        <div class="rightThird picture"></div>
        <div class="rightFourth picture"></div>
    </div>
    <div class="buttonCnt">
        <Button label="View the photos" class="sliderButton"></Button>
    </div>
</div>
<div class="mainBoatPage">
    <div class="leftMain">
        <div class="ownedInfo">
            <span class="topOwnedInfo">Motorboat owned by Miguel</span>
            <span class="bottomOwnedInfo">12 people ⋅ 3 cabins ⋅ 6 berths ⋅ 2 bathrooms</span>
        </div>
        <div class="mainFeatures">
            <div class="featureComponent">
                <div class="icon">
                    <i class="pi pi-users" style="font-size: 48px;"></i>

                </div>
                <div class="featureDescription">
                    <div class="descriptionTitle">With Crew</div>
                    <div class="descriptionSubtitle">
                        A professional crew will be present on board the boat</div>
                </div>
            </div>
            <div class="featureComponent">
                <div class="icon">
                    <i class="pi pi-trophy" style="font-size: 48px;"></i>

                </div>
                <div class="featureDescription">
                    <div class="descriptionTitle">Super owner</div>
                    <div class="descriptionSubtitle">
                        
                        Miguel is an experienced boat renter with excellent reviews and is committed to providing quality services.</div>
                </div>
                
            </div>
            <div class="featureComponent">
                <div class="icon">
                    <i class="pi pi-pen-to-square" style="font-size: 48px;"></i>

                </div>
                <div class="featureDescription">
                    <div class="descriptionTitle">Free cancelation</div>
                    <div class="descriptionSubtitle">
                        
                    Full refund until the day before departure (excluding service fees and commission).                </div>
                </div>
                
            </div>
           

        </div>
        <div class="boatDescription">
            <span class="descriptionTitle">Description of Miguel's motorboat</span>

            <span class="descSubtitle">Motorboat Luxury Yacht Marina Ibiza 850hp</span>

            <span class="descriptionExtrasTitle">MANDATORY EXTRAS</span>
            <ul class="extrasList">
                <li>- Skipper: 250$/day</li>
                <li>- Sailor: 250$/day</li>
                <li>- Fuel according to consumption</li>
            </ul>
            <br/>
            ...
            <Button label="Read more" class="readMoreBtn"></Button>
        </div>
        
        <div class="features">
            <div class="featuresTitle">Features</div>
            <div class="featureList">
            <div class="featuresComponent">
                <div class="featureComponentTitle">Manufacturer: </div>
                <div class="featureComponentValue">Luxury Yacht</div>
            </div>
            <div class="featuresComponent">
                <div class="featureComponentTitle">Model: </div>
                <div class="featureComponentValue">Marina Ibiza</div>
            </div>
            <div class="featuresComponent">
                <div class="featureComponentTitle">Engine power: </div>
                <div class="featureComponentValue">850hp</div>
            </div>
            <div class="featuresComponent">
                <div class="featureComponentTitle">Length: </div>
                <div class="featureComponentValue"> 15m</div>
            </div>
            <div class="featuresComponent">
                <div class="featureComponentTitle">Year: </div>
                <div class="featureComponentValue">2021</div>
            </div>
            <div class="featuresComponent">
                <div class="featureComponentTitle">Onboard capacity: </div>
                <div class="featureComponentValue">12 people</div>
            </div>
            <div class="featuresComponent">
                <div class="featureComponentTitle">Number of cabins: </div>
                <div class="featureComponentValue">3</div>
            </div>
            <div class="featuresComponent">
                <div class="featureComponentTitle">Number of berths:</div>
                <div class="featureComponentValue">6</div>
            </div>
            <div class="featuresComponent">
                <div class="featureComponentTitle">Number of bathrooms: </div>
                <div class="featureComponentValue">2</div>
            </div>
        </div>
        </div>
        
        
    </div>
    <div class="rightMain">
        <div class="priceComponentCnt" id="priceComponentCnt">
        <div class="priceComponent" id="priceCnt">
            <div class="dateField">
                <span class="dateDescription">Dates:</span>
                <div
                    class="col-6 p-2 border col-md-auto m-auto dateCnt"
                    style="cursor: pointer"
                    @click="showCalendar()"
                >
                    {{ selectedDate[0].format("DD MMM, YYYY") }} -
                    {{ selectedDate[1].format("D MMM, YYYY") }}
                    <i class="fa fa-calendar"></i>
                </div>
                <div class="row mt-1 border dateRangeCnt" v-show="show.calendar">
                    <HelloWorld
                        v-model="selectedDate"
                        @onSelect="showCalendar"
                        :next-prev-icon="true"
                        :last-month="todayDt"
                        :first-month="firstDt"
                        :enableSecondCalendar="true"
                    />
                </div>

            </div>
            <div class="listOfPrices">
                <div class="priceField" id="charter">
                    <div class="priceFieldDesc">Charter</div>
                    <div class="priceFieldPrice">4,050$</div>
                </div>
                <div class="priceField" id="service">
                    <div class="priceFieldDesc">Service Fee</div>
                    <div class="priceFieldPrice">45$</div>
                </div>
                <div class="priceField" id="dechand">
                    <div class="priceFieldDesc">Deckhand</div>
                    <div class="priceFieldPrice">750$</div>
                </div>
                <div class="priceField" id="skipper">
                    <div class="priceFieldDesc">Skipper</div>
                    <div class="priceFieldPrice">750$</div>
                </div>
                <div class="priceField" id="total">
                    <div class="priceFieldDesc">Total</div>
                    <div class="priceFieldPrice">5,595$</div>
                </div>
            </div>
        </div>
        <Button label="Request a quotation" class="priceButton"></Button>
        </div>
    </div>
    
</div>
<div class="conditions">
            <div class="conditionsTitle">Conditions</div>
            <div class="conditionsMainCnt">
            <div class="leftConditions">
                <div class="leftConditionsTitle">
                    Check-in & Check-out
                </div>
                <div class="leftConditionsList">
                    <div class="leftCondEl">
                        <div class="leftCondListTitle">Check-in (day rental) </div>
                        <div class="leftCondListValue">11:00 AM</div>
                    </div>
                    <div class="leftCondEl">
                        <div class="leftCondListTitle">Check-out (day rental) </div>
                        <div class="leftCondListValue">7:00 PM</div>
                    </div>
                    <div class="leftCondEl">
                        <div class="leftCondListTitle">Check-in: </div>
                        <div class="leftCondListValue">11:00 AM</div>
                    </div>
                    <div class="leftCondEl">
                        <div class="leftCondListTitle">Check-out </div>
                        <div class="leftCondListValue">7:00 PM</div>
                    </div>
                </div>
            </div>
            <div class="rightConditions">
                <div class="rightConditionsTitle">
                    Boat rules
                </div>
                <div class="rightCondEl">
                        <div class="rightCondListTitle">Fuel included in price: </div>
                        <div class="rightCondListValue">No</div>
                    </div>
            </div>
            <div class="cancellation">
                <div class="cancellationTitle">
                    Cancellation policy
                </div>
                <div class="cancelationText">
                    Full refund up to 1 day before arrival, excluding fees and commission.
                </div>
                <div class="cancelationBtn">
                <div class="learnCancelation">
                    Learn more
                </div>
                <div class="iconCancelation"><i class="pi pi-angle-right"></i></div>
                </div>
            </div>
        </div>
        </div>
        <div class="faq">
            <div class="faqTitle">
                Frequently asked question
            </div>
            <div class="faqList">
                <div class="faqListLeft">
                <div class="faqElementLeft">
                    <Accordion expandIcon="pi pi-plus" collapseIcon="pi pi-minus" class="questionEl">
                        <AccordionPanel value="0">
                            <AccordionHeader>
                                What happens in the case of bad weather?
                            </AccordionHeader>
                            <AccordionContent>
                                <p class="m-0">
                                    If the weather does not allow you to go out to sea, it is preferable to postpone the booking and to agree on a new date with the boat owner. For daily rentals, you have the possibility to subscribe to our Weather Guarantee in order to be fully reimbursed in case of bad weather (special weather report, storm, etc...).
                                </p>
                            </AccordionContent>
                        </AccordionPanel>
                    </Accordion>
                </div>
                <div class="faqElementLeft">
                    <Accordion expandIcon="pi pi-plus" collapseIcon="pi pi-minus">
                        <AccordionPanel value="0">
                            <AccordionHeader>
                                Am I insured in case of problems with the boat at sea?
                            </AccordionHeader>
                            <AccordionContent>
                                <p class="m-0">
                                    All boats available on Click&Boat are insured. If the boat is damaged upon return, the boat's insurance will cover up to a certain amount, and the rest will be taken out of your deposit. Please note that most incidents are settled out of court with the boat owner. You can add additional insurance (excess, assistance, etc.) directly on Click&Boat when you make your reservation.
                                </p>
                            </AccordionContent>
                        </AccordionPanel>
                    </Accordion>
                </div>
                </div>
                <div class="faqElement">
                    <Accordion expandIcon="pi pi-plus" collapseIcon="pi pi-minus" class="questionEl">
                        <AccordionPanel value="0">
                            <AccordionHeader>
                               Is fuel include in the charter price?
                            </AccordionHeader>
                            <AccordionContent>
                                <p class="m-0">
                                    Fuel is not included in the rental price. Please contact the owner if you would like an estimate of the fuel cost of booking this boat.
                                </p>
                            </AccordionContent>
                        </AccordionPanel>
                    </Accordion>
                </div>
            </div>
            </div>
</div>
<div class="footer">
    <span class="footerhref">shadowcoed.fun</span>
</div>
</template>

<style scoped>
 
 .boatPageMainCnt {
    max-width: 1028px;
    margin:auto;
 }

 .topCnt {
    margin-left: 10px;
    margin-top: 20px;

    .topTitle {
        font-weight: 500;
        font-size: 24px;
    
    }

    .topFeatures {
        display: block;
        height: 20px;
        position: relative;
    }
 }
 
 .slider {
    position: relative;
    width: 100%;
    height: 60vh;
    display: flex;
    justify-content: space-around;
    gap: 5px;
    margin: auto;
    
    .sliderLeft {
        width: 50%;
        height:100%;
        background-image: url("../images/boatPage/boat1.jpg");
        background-position: center;
        background-repeat: no-repeat;
        background-size: cover;
        margin-left: 10px;
    }

    .sliderRight {
        display: flex;
        gap: 5px;
        flex-wrap: wrap;
        width: 50%;
        height: 100%;
        overflow: hidden;
        
        .rightFirst {
            background-image: url("../images/boatPage/boat2.jpg");
            width: 49%;
            height:50%;
            background-position: center;
            background-repeat: no-repeat;
            background-size: cover;
            
        } 
        .rightSecond {
            background-image: url("../images/boatPage/boat3.jpg");
            width: 49%;
            height:50%;
            background-position: center;
            background-repeat: no-repeat;
            background-size: cover;
        } 
        .rightThird {
            background-image: url("../images/boatPage/boat4.jpg");
            width: 49%;
            height: 50%;
            background-position: center;
            background-repeat: no-repeat;
            background-size: cover;
        } 
        .rightFourth {
            background-image: url("../images/boatPage/boat5.jpg");
            width: 49%;
            height: 50%;
            background-position: center;
            background-repeat: no-repeat;
            background-size: cover;
        }   
    }

    .picture {
        opacity: 1;
        filter:alpha(opacity=100)
    }

    .picture:hover{
        opacity: 0.5;
        filter:alpha(opacity=40);
        cursor:pointer;

    }

    .buttonCnt{
        position: absolute;
        bottom: 1em;
        right: 1.5em;
    }
}

.mainBoatPage {
    display: flex;
    margin: 10px;
    gap: 40px;
}

.leftMain {
    width: 60%;
}

.ownedInfo {
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;
}

.topOwnedInfo {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 1.5px;
}

.bottomOwnedInfo {
    color: grey;;
}

.mainFeatures {
    display: flex;
    flex-direction: column;
    gap: 10px
}

.featureComponent {
    display: flex;
    gap: 30px;
    height: 80px;
    align-items: center;
    margin: 10px 0;
}

.descriptionTitle {
    font-size: 24px;
    font-weight: 700;
    color: #343a40;
    letter-spacing: 1.5px;
}

.descriptionSubtitle {
    font-size: 18px;
    color: #677785;
}



.rightMain {
    width: 40%;
    margin-top: 2rem;
    padding: 15px;
}

.priceComponentCnt {
    box-shadow: 0 .5rem 2.5rem .25rem rgba(42, 43, 45, 0.17);
    border: .0625rem solid var(--borderStaticEnabled);
    padding: 20px;
}

.priceFixed {
    position: sticky;
    top: 2em;

}

.dateRangeCnt {
    display: block;
    user-select: none;
    position: absolute;
    left: calc(50% - 356.5px);
    top: calc(50% + 6.5px);
    right: auto;
    z-index: 1001;

    box-shadow: 0 .5rem 1rem rgba(0, 0, 0, 0.16);
    font-weight: var(--fontLaborReg);
    font-family: var(--fontLabor);
    font-size: 1rem;
    line-height: 1.5rem;
    color: var(--contentPrimaryEnabled);
    text-decoration: none;
    border-radius: 1rem;
    background-color: var(--backgroundSurfaceEnabled);
    padding: 1.5rem 2rem;
    width: auto;
    min-width: 36.5rem;
    border: 0;
    background-color: white;

}

.dateDescription {
    display: block;
    color: #343a40;
    margin-bottom: .25rem;
    font-size: 1.2rem;
}

.dateCnt {
    padding: 15px !important;
    margin-bottom: 15px !important;
    text-align: center;
    font-weight: 500;
    font-size: 1.2rem;
}

.priceField {
    display: flex;
    justify-content: space-between;
    font-size: 1.2em;
    margin-bottom: 7px;
}

.priceFieldDesc {
    color: #677785;
    font-weight: 400;
}

.priceFieldPrice {
    font-weight: 700;
    letter-spacing: 1px;
    font-size: 1.1em;
}

.priceButton {
    width: 100%;
    height: 60px;
    color: white;
    font-size: 20px;
    letter-spacing: 1px;
    margin: 15px 0;
}

.boatDescription {
    margin-top: 40px;
}

.descriptionTitle {
    display: block;
}

.descSubtitle {
    display: block;
    font-size: 1.2em;
    font-weight: 400;
    margin-bottom: 40px;
}

.descriptionExtrasTitle {
    display: block;
    margin-bottom: 10px;
}

.extrasList {
    list-style: none;
}

.readMoreBtn {
    display: block;
    margin-top: 10px;
    background-color: transparent;
    border: none;
    color: #34d399;
    cursor: pointer;
}

.features {
    margin-top: 30px;
}

.featuresTitle {
    font-size: 1.45em;
    font-weight: 500;
    margin-bottom: 20px;
}

.featureList {
    display: flex;
    flex-wrap:wrap;
}

.featuresComponent {
    width: 50%;
    display: flex;
    justify-content: flex-start;
    gap: 10px;
    margin: 5px 0;
}

.featureComponentTitle {
    font-size: 16px;
    font-weight: 100;
}

.featureComponentValue {
    font-size: 16px;
    font-weight: 400;
}

.conditions {
    margin: 30px 10px;

}

.conditionsTitle {
    font-size: 1.45em;
    font-weight: 500;
    margin-bottom: 20px; 
}

.conditionsMainCnt {
    display: flex;
}

.leftConditions{
    width: 33%;
}

.leftConditionsTitle {
    font-size: 1.1em;
    font-weight: 500;
}

.rightConditionsTitle, .cancellationTitle {
    font-size: 1.1em;
    font-weight: 500;
}

.rightConditions {
    width: 33%;
}

.leftConditionsList {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 10px;
}

.leftCondEl {
    display: flex;
    display: flex;
    justify-content: flex-start;
    gap: 10px;
    margin-top: 5px;
}

.rightCondEl {
    display: flex;
    display: flex;
    justify-content: flex-start;
    gap: 10px;
    margin-top: 5px
}

.leftCondListTitle, .rightCondListTitle {
    font-size: 16px;
    font-weight: 100;
}

.leftCondListValue, .rightCondListValue {
    font-size: 16px;
    font-weight: 400;
}

.cancelation {
    width: 33%;
}

.cancelationText {
    margin-top: 5px;
    font-size: 16px;
    font-weight: 100;
}

.cancelationBtn {
    display: flex;
    gap: 10px;
    margin-top: 20px;
    align-items: center;
}

.learnCancelation {
    text-decoration: underline;
    font-weight: 500;
}

.faq {
    margin: 10px;
    margin-top: 40px;
    margin-bottom: 40px;
}

.faqTitle {
    font-size: 1.45em;
    font-weight: 500;
    margin-bottom: 20px;
}

.faqList {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
}

.faqElement, .faqListLeft {
    width: 49%;  
}

.faqListLeft {
    display: flex;
    flex-direction: column;
    gap: 5px
}


:deep(.p-accordionheader) {
    background-color: #f5f5f5 !important;
    border: none;
    color: black !important;

}

:deep(.p-accordionpanel, .p-accordionpanel-active) {
    border: none;
    color: black !important;
    font-size: 16px;
    font-weight: 500 !important;
    background-color: #f5f5f5 !important;

}

:deep(.p-accordioncontent-content) {
    background-color: #f5f5f5 !important;
    color: black;
    font-size: 16;
}

:deep(.p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover .p-accordionheader-toggle-icon) {
    color:black !important;
}

:deep(.p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) .p-accordionheader:hover .p-accordionheader-toggle-icon) {
    color: black !important;
}

.footer {
    width: 100vw;    
    height: 50px;    
    background-color: rgb(58, 61, 62);    
    margin-bottom: 0px;
}

.footerhref {
    display: flex;
    justify-content: center;
    text-align: center;
    height: 100%;
    align-items: center;
    color: white;
    cursor: pointer;
}
</style>