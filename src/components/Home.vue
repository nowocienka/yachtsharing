<script>

import 'primeicons/primeicons.css'
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import FloatLabel from 'primevue/floatlabel';
import DatePicker from 'primevue/datepicker';
import MultiSelect from 'primevue/multiselect';
import Button from 'primevue/button';
import Avatar from 'primevue/avatar';

import { ref } from "vue";



export default {

    data(){
        return{
            cities: [1,2,3,4],
            startDate: null,
            endDate: null,
        }
    },

    components: {
        Card,
        InputText,
        FloatLabel,
        DatePicker,
        MultiSelect,
        Button,
        Avatar
    }
}
</script>

<template>


<main>
<div class="frontView"> 
    <div class="mainSearchComponent">
    <Card>
    <template #title>The best solution for your yacht charter</template>
    <template #content>
        <p>More than 55,000 private yacht rentals and bareboat charters near me and worldwide for your next boating trip</p>
        <div>
        <div class="mainCardField">
            <label for="username">Place of departure</label>

            <IconField class="mainCardInput">
                <InputIcon class="pi pi-search" />
                <InputText id="username" v-model="value" aria-describedby="username-help" placeholder="Ibiza, Croatia, Sardinia..."/>
            </IconField>
   
        </div>
        <div class="mainCardField">
           <InputGroup class="dateField"> 
            <div class="dateInput">
                <label for="birth_date">Starting date</label>

            <IconField class="mainDateStartInput">
                <InputIcon class="pi pi-calendar" />

                
                <DatePicker v-model="startDate" inputId="start_date" />
            </IconField> 
            </div>
            <div class="dateInput">
                <label for="birth_date">Ending date</label>

            <IconField class="mainDateEndtInput">
                <InputIcon class="pi pi-calendar" />

                
                <DatePicker v-model="endDate" inputId="start_date" />
            </IconField>   
            </div>      
</InputGroup> 



        </div>
        <div class="mainCardField">
            <label for="username">Boat  type</label>

            <MultiSelect v-model="selectedCities" :options="cities" optionLabel="name" filter placeholder="RIB, Sailboat, Catamaran"
    :maxSelectedLabels="3" class="w-full md:w-80 mstest" /> 

        </div>
    </div>
    <Button label="Search" class="mainPageFormButton" />

    </template>
    </Card>
</div>
    <!-- <img class="frontImg" src="../images/main2.avif"> -->
</div>
<div class="selectionSection">
    <h5>The selection from <span class="theCommunity">the community</span></h5>
    <div class="boxesSection">
        <div class="column">
            <div class="selectionBox sail">
                <div class="boxTitle">Sailing Boat</div>
            </div>
            <div class="selectionBox motor">
                <div class="boxTitle">Motorboat</div>
            </div>
        </div>
        <div class="column">
            <div class="selectionBox italy">
                <div class="boxTitle">Italy</div>
            </div>
            <div class="selectionBox dubai">
                <div class="boxTitle">Dubai</div>
            </div>
        </div>
        <div class="column">
            <div class="selectionBox croatia">
                <div class="boxTitle">Croatia</div>
            </div>
            <div class="selectionBox greece">
                <div class="boxTitle">Greece</div>
            </div>
        </div>
        
    </div>
    <span class="alsoDiscover">Also discover: Amsterdam, Athens, Barcelona, Canal du Midi, Cannes, Como, Corfu, Corsica, Dubrovnik, France, Malta, Monaco, Sardinia, Turkey, Zadar
    </span>
</div>
<div class="splitSection">
    <div class="splitTitleMainCnt">
        <div class="splitTitleCnt">
            <span class="splitTitle">Split</span>
            <spn class="splitSubtitle">Croatian Paradise</spn>
        </div>
        <Button class="splitButton">Discover</Button>
    </div>
</div>
<div class="reviewSection">
    <h5>Fellow sailors share their <span class="theCommunity">amazing experiences</span></h5>
    <div class="cardSection">
        <div class="cardColumn">
        <Card class="reviewCard">
            <template #title>
                <div class="userComponent">
                    <div class="avatarCnt">
                        <Avatar image="src/images/rick.png" class="mr-2" size="xlarge" shape="circle" />

                    </div>
                    <div class="userInfo">
                        <div class="nameAndGrade">
                            <div class="nameCnt">Rick Sanchez</div>
                            <div class="gradeCnt">
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                            </div>
                        </div>
                        <div class="placeAndDate">Sep 2024 Rent a boat in Sunseeker 43 Thunderhawk in Ibiza
                        </div>
                    </div>
                </div>
            </template>
            <template #content>
                <p class="m-0">
                    It was a nice experience to have Ellie onboard of Pámpano Luxury Yacht! The communication was easygoing, the treatment was respectful and we really enjoyed the company of these guests!


                </p>
            </template>
        </Card>
        <Card class="reviewCard">
            <template #title>
                <div class="userComponent">
                    <div class="avatarCnt">
                        <Avatar image="src/images/rick.png" class="mr-2" size="xlarge" shape="circle" />

                    </div>
                    <div class="userInfo">
                        <div class="nameAndGrade">
                            <div class="nameCnt">Rick Sanchez</div>
                            <div class="gradeCnt">
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                            </div>
                        </div>
                        <div class="placeAndDate">Sep 2024 Rent a boat in Sunseeker 43 Thunderhawk in Ibiza
                        </div>
                    </div>
                </div>
            </template>
            <template #content>
                <p class="m-0">
                    It was a nice experience to have Ellie onboard of Pámpano Luxury Yacht! The communication was easygoing, the treatment was respectful and we really enjoyed the company of these guests!


                </p>
            </template>
        </Card>
        </div>
        <div class="cardColumn">
        <Card class="reviewCard">
            <template #title>
                <div class="userComponent">
                    <div class="avatarCnt">
                        <Avatar image="src/images/rick.png" class="mr-2" size="xlarge" shape="circle" />

                    </div>
                    <div class="userInfo">
                        <div class="nameAndGrade">
                            <div class="nameCnt">Rick Sanchez</div>
                            <div class="gradeCnt">
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                            </div>
                        </div>
                        <div class="placeAndDate">Sep 2024 Rent a boat in Sunseeker 43 Thunderhawk in Ibiza
                        </div>
                    </div>
                </div>
            </template>
            <template #content>
                <p class="m-0">
                    It was a nice experience to have Ellie onboard of Pámpano Luxury Yacht! The communication was easygoing, the treatment was respectful and we really enjoyed the company of these guests!


                </p>
            </template>
        </Card>
        <Card class="reviewCard">
            <template #title>
                <div class="userComponent">
                    <div class="avatarCnt">
                        <Avatar image="src/images/rick.png" class="mr-2" size="xlarge" shape="circle" />

                    </div>
                    <div class="userInfo">
                        <div class="nameAndGrade">
                            <div class="nameCnt">Rick Sanchez</div>
                            <div class="gradeCnt">
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                                <i class="pi pi-star-fill" style="color: #34d399"></i>
                            </div>
                        </div>
                        <div class="placeAndDate">Sep 2024 Rent a boat in Sunseeker 43 Thunderhawk in Ibiza
                        </div>
                    </div>
                </div>
            </template>
            <template #content>
                <p class="m-0">
                    It was a nice experience to have Ellie onboard of Pámpano Luxury Yacht! The communication was easygoing, the treatment was respectful and we really enjoyed the company of these guests!


                </p>
            </template>
        </Card>
        </div>

    </div>
</div>
<div class="favouriteDestinations">
    <h5>Our <span class="theCommunity">favourite</span> destinations</h5>
    <div class="destinationsBoxes">
        <div class="placeBox guadelupe">
            <span class="favouriteTitle">Guadelupe</span>
        </div>
        <div class="placeBox ibiza">
            <span class="favouriteTitle">Ibiza</span>

        </div>
        <div class="placeBox frenchRiviera">
            <span class="favouriteTitle">French Riviera</span>

        </div>
    </div>
</div>
<div class="estimateEarnings">
<div class="estimateTitleCnt">
    <div class="estimateTitle">
        <h5>Are you a yacht <span class="theCommunity">owner</span>?</h5>
    </div>
    <div class="estimateSubtitle">
        Estimate the chartering value of your yacht
    </div>
    <router-link :to="`/earnings`">
    <Button class="estimateButton">Estimate your earnings</Button>
    </router-link>
</div>
</div>
<div class="faq">
    <h5>FAQ</h5>
    <div class="questionCnt">
        <div class="question">How can I charter a yacht with Click&Boat?
        </div>
        <div class="answer">Create a free account and fill out your nautical profile and CV. You can search on the website or app and use the filters: destination, dates, type of boat, number of passengers, planned activities, etc. to find the boat that best fits your needs. If you're still unsure, you can get help from the Click&Boat cruise advisors free of charge. Once you find a boat you like, you can request a quote and/or immediate reservation, including the extras of your choice (insurance and services)! If necessary, Click&Boat or the boat owner will check the final details with you together. You can then validate the reservation, and after that, all you have to do is set sail!
        </div>
        <div class="question">What types of yachts are available for charter?
        </div>
        <div class="answer">On Click&Boat, you can rent all types of boats: license-free boats, RIBs (Rigid Inflatable Boats), motor boats, sailing or motor yachts, sailboats, catamarans, houseboats, jet skis... All you have to do is choose.
        </div>
        <div class="question">Is a sailing license required to charter a yacht?
        </div>
        <div class="answer">In many regions, the options for renting a boat without a license are often limited to those with smaller engines. For example, boats with engines less than 15 horsepower are frequently exempt from license requirements. Always check local laws to understand any limitations that might apply. If you do not have a license, you can opt to rent a boat with a skipper.
        </div>
        <div class="question">What are the costs of yacht charter?
        </div>
        <div class="answer">The cost of chartering a yacht on Click&Boat vary by location, type of boat, and season. Additional costs can include fuel, skipper fees, and extra equipment. Smaller boats start from €100 per day with larger, more luxurious yachts costing a few thousand euro per day. Always confirm inclusions with the the owner or our sales advisors.
        </div>
        <div class="question">What services are included in the yacht charter?
        </div>
        <div class="answer">When you rent a boat via Click&Boat, the bareboat and insurance are included (note that cancellation insurance is optional). As for additional services, such as the skipper, fuel, sports equipment, meal care, the presence of staff or provisioning, it is recommended to check the advertisement carefully and request a quote from the owner, to be sure you have everything you need on board!
        </div>
        <div class="question">Can I charter a yacht with a crew?
        </div>
        <div class="answer">Yes, you can charter a yacht with a crew. The crew usually includes a skipper and, depending on the offer, other crew members such as a cook, a deckhand or a hostess. This way, you can sit back and enjoy the trip while experienced professionals take care of navigation, safety, catering and service on board.
        </div>
        <div class="question">What should I bring when chartering a yacht?
        </div>
        <div class="answer">When chartering a yacht, you should bring sun protection (sun cream, hat, sunglasses), swimwear, towels, comfortable clothing, shoes with non-slip soles, personal documents (ID card, driving licence), food and drink and, if necessary, medication and seasickness tablets. Don't forget your camera for great memories!
        </div>
    </div>
</div>
<div class="footer">
<span class="footerhref">shadowcode.fun</span>
</div>
</main>
</template>

<style scoped>

    :deep(.p-card){
        background: white;
        color: black;
    }

    :deep(#start_date){
        background-color: white;
        border: none;
        color: black;

    }

    :deep(#end_date){
        background-color: white;
        border: none;
        color: black;
    }

 

    :deep(.p-datepicker-panel, .p-component){
        background-color: white !important;
    }

    .mstest{
        background: white !important;
        color: #18181b !important;
    }
   
    .topHome {
        height: 50px;
        max-width: 100vw;
    }

    .mainSearchComponent {
        position: absolute;
        top: 20%;
        left: 15rem;
        width: 400px;
    }

    .frontView {
        max-width: 100%;
        height: 100vh;
        background: url("../images/main2.avif") no-repeat ;
        background-position: center;
        background-position-y: 0;
        overflow: hidden;
        background-size: cover;
    }

    .mainCardField {
        border: none;
        outline: none;
        display: flex;
        flex-direction: column;
        margin: 40px 0;
    }

    .mainCardInput{
        
        border: 1px solid lightgrey;
        padding:2px 5px;
        border-radius: 5px;
        color: black !important;
    }

    :deep(.p-inputtext) {
        color: black;
    }

    :deep(.p-datepicker) {
        color: black !important;
    }


    input{
        background-color: white;
        border: none
    }
    
    label {
        font-weight: bold;
    }

    .dateField{
        display: flex;
    }

   .mainDateStartInput{
    display: flex;
    align-items: center;
    border: 1px solid lightgrey;
    border-radius: 5px 0 0 5px;
    padding: 2px 5px;
   }

   .mainDateEndtInput{
    display: flex;
    align-items: center;
    border: 1px solid lightgrey;
    border-radius: 0 5px 5px 0;
    padding: 2px 5px;
   }

   .mainPageFormButton {
    float: right;
   }


   .selectionSection {
    width: 100vw;
    height: 90vh;
    padding: 0 10em;
    display: flex;
    flex-direction: column;
   }

   .alsoDiscover {
    display: block;
    padding: 0 10px;
   }
   

   h5 {
    font-weight: bold;
    font-size: 2em;
    text-align: center;
    margin: 30px;
   }

   .theCommunity {
    font-weight: bold;
    color: #34d399;
   }
   
   .boxesSection {
    display: flex;
    height: 100%;
   }

   .column {
    width: 33.3%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
   }

   .selectionBox {
    margin: 10px;
    position: relative;
   }

   .sail {
    background: url(../images/sailing.jpg) top no-repeat;
    height: 46%;
   }

   .motor {
    background: url(../images/motorboat.png) center no-repeat;
    height: 45%;
    
   }

   .italy {
    background: url(../images/italy.jpg) center no-repeat;
    height: 35%;
   }

   .dubai {
    background: url(../images/dubai.png) center no-repeat;
    height: 65%;
   }

   .croatia {
    background: url(../images/croatia.jpg) center no-repeat;
    height: 40%;
   }

   .greece {
    background: url(../images/greece.avif) bottom no-repeat;
    height: 60%;
   }

   .boxTitle {
    position: absolute;
    bottom:20px;
    left: 20px;
    color: white;
    font-weight: 700;
    font-size: 1.5em;
    padding: 5px;
   }

   .boxTitle:hover {
    color:#34d399;
    cursor: pointer;
   }

   .reviewSection {
    position: relative;
    display: block;
    padding: 0 10em;
    margin: 5em 0;    
   }

   .cardSection {
    display: flex;
   }

   .cardColumn{
    margin: 0 10px;
   }

   .reviewCard {
    width: 100%;
    padding: 10px;
    margin: 10px;
   }

   .splitSection {
    margin: 10em 0;
    background: url("../images/split.jpg")  center no-repeat;
    height: 60vh;
   }

   .splitTitleMainCnt {
    height: 80%;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
   }

   .splitTitleCnt {
    display: flex;
    flex-direction: column;
   }

   .splitTitle{
    color: white;
    font-size: 4.2em;
    text-align: center;
    font-weight: 600;
   }

   .splitSubtitle{
    color: white;
    font-size: 3em;
    text-align: center;
    font-weight: 400;
   }

   .splitButton{
    width: 12rem;
    height: 4rem;
    align-self: center;
    border-radius: 6.25rem;
    font-weight: 500;
    color: white;
    font-size: 1.6em;
    cursor: pointer;
   }

   .userComponent {
    display: flex;
    align-items:center;
   }

   .userInfo{
    display: flex;
    flex-direction: column;
   }

   .nameAndGrade{
    display: flex;
    justify-content: space-between;
   }

   .nameCnt{
    font-size:24px;
   }

   .gradeCnt{ 
    display: flex;
    column-gap: 2px;
    align-items: center;
   }

   .placeAndDate{
    font-size:16px;
    color:gray;
   }

   .favouriteDestinations{
    position: relative;
    display: block;
    padding: 0 10em;
    margin: 5em 0;
   }

   .estimateEarnings{
    position: relative;
    display: block;
    padding: 0 10em;
    margin: 5em 0;
    border-top: 1px solid lightgrey;
    border-bottom: 1px solid lightgrey;
   }

   .estimateSubtitle{
    text-align: center;
    font-size: 20px;
    margin-top: -30px;
    font-weight:100;
   }

   .estimateButton{
    text-align: center;
    margin: 40px auto;
    display: flex;
    font-size: 1.5em;
    font-weight: 500;
    color: white;
   }

   .destinationsBoxes{
    display: flex;
    justify-content: space-around;
   }

   .placeBox{
    width: 30%;
    height: 300px;
    margin: 15px;
    padding: 15px;
    cursor:pointer;
   }

   .guadelupe {
    background: url("../images/guadelupe.jpg") center no-repeat;
   }

   .frenchRiviera {
    background: url("../images/frenchRiviera.webp") center no-repeat;
   }

   .ibiza {
    background: url("../images/ibiza.jpeg") center no-repeat;
   }

   .favouriteTitle{
    color:white;
    font-size: 2em;
    font-weight: 500;
    position: absolute;
    bottom: 30px;
   }

   .faq{
    position: relative;
    display: block;
    padding: 0 10em;
    margin: 5em 0;
   }

   .question{
    font-size: 2em;
    font-weight: 500;
    margin-top: 20px;
   }

   .answer{
    color: grey;
    text-align: justify;
   }

   .footer{
    width: 100vw;
    height: 50px;
    background-color: rgb(58, 61, 62);
    margin-bottom: 0px;
   }
   
   .footerhref{
    display: flex;
    justify-content: center;
    text-align: center;
    height: 100%;
    align-items: center;
    color: white;
    cursor: pointer;
   }

   .footerhref:hover{
    color: rgb(12, 172, 200);
    font-weight: 500;
   }


</style>