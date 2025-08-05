<script>
    import Card from 'primevue/card';
    import Select from 'primevue/select';
    import InputGroup from 'primevue/inputgroup';
    import InputGroupAddon from 'primevue/inputgroupaddon';
    import InputText from 'primevue/inputtext';
    import InputNumber from 'primevue/inputnumber';
    import Button from 'primevue/button';

    export default {
        name: "Earnings",

        data(){
        return{
            selectedBoat: null,
            selectedRegion: null,
            boatTypes: [
                { name: 'Sailboat', code: 'Sail' },
                { name: 'Gulet', code: 'Gulet' },
                { name: 'Motorboat', code: 'Motor' },
                { name: 'RIB', code: 'RIB' },
                ],
            boatRegions: [
                { name: 'Brittany', code: 'Brittany' },
                { name: 'Corsica', code: 'Corsica' },
                { name: 'Greece', code: 'Greece' },
                { name: 'Spain', code: 'Spain' },
                { name: 'Guadeloupe', code: 'Guadeloupe' },
                { name: 'Île-de-France', code: 'Île-de-France' },
                { name: 'Italy', code: 'Italy' },
                { name: 'Hérault', code: 'Hérault' },
                { name: 'Martinique', code: 'Martinique' },
                { name: 'Pays de la Loire', code: 'Pays de la Loire' },
                { name: 'Portugal', code: 'Portugal' },
                { name: 'Provence-Alpes-Côte d\'Azur', code: 'Provence-Alpe' },
                { name: 'Switzerland', code: 'Switzerland' },
            ],
            }
        },

        components:{
            Card,
            Select,
            InputGroup,
            InputGroupAddon,
            InputText,
            InputNumber,
            Button
        }
    }
</script>

<template>
    <div class="topCnt">
        <div class="estimateTitleCnt">
            <span class="estimateTitle">Earn money by hiring out your boat on shadowCodeFun
            </span>
            <span class="estimateSubtitle">On average, our owners earn more than €2,000 per year
            </span>
        </div>
    </div>
    <Card class="earningsCard">
    <template #title  class="estimateTitle">Estimate the charter value of your yacht</template>
    <template #content>
        <div class="formMainCnt">
                <div class="estimateFormField">
                    <label>Boat type</label>
                    <div class="card flex justify-center">

                        <Select v-model="selectedBoat" :options="boatTypes" optionLabel="name" placeholder="Select boat type" class="w-full md:w-56 select" />
                    </div>
                </div>
                <div class="estimateFormField">
                    <label>Number of passengers</label>
                    <div class="card flex justify-center">
                        <InputGroup>
                            <InputNumber class="inputNumber"/>
                            <InputGroupAddon class="icon">
                                <i class="pi pi-user"></i>
                            </InputGroupAddon>
                        </InputGroup>
                    </div>
                </div>
                <div class="estimateFormField">
                    <label>Year of construction</label>
                    <div class="card flex justify-center">
                            <InputNumber class="inputNumber"/>     
                    </div>
                </div>
                <div class="estimateFormField">
                    <label>Length</label>
                    <div class="card flex justify-center">
                        <InputGroup>
                            <InputNumber class="inputNumber"/>
                            <InputGroupAddon class="icon">
                                m
                            </InputGroupAddon>
                        </InputGroup>
                    </div>
                </div>
                <div class="estimateFormField">
                    <label>Engine power</label>
                    <div class="card flex justify-center">
                        <InputGroup>
                            <InputNumber class="inputNumber"/>
                            <InputGroupAddon class="icon">
                                ch
                            </InputGroupAddon>
                        </InputGroup>
                    </div>
                </div>
                <div class="estimateFormField">
                    <label>Region boat is located</label>
                    <div class="card flex justify-center">

                        <Select v-model="selectedRegion" :options="boatRegions" optionLabel="name" placeholder="Select region" class="w-full md:w-56 select" />
                    </div>
                </div>
                <div class="estimateFormField">
                    <label>Email</label>
                    <div class="card flex justify-center">
                            <InputText class="inputNumber" type="email"/>     
                    </div>
                </div>
                <div class="estimateFormField">
                    <label>Telephone number</label>
                    <div class="card flex justify-center">
                            <InputText class="inputNumber" type="email"/>     
                    </div>
                </div>
            
        </div>
        <div class="estimateButtonCnt">
            <Button label="Estimate my potential income" class="estimateButton"></Button>
        </div>
       
    </template>
</Card>
</template>

<style scoped>

    .topCnt{
        background: url("../images/estimate.jpg") center  no-repeat;
        width: 100vw;
        height: 35vh;
    }

    .estimateTitleCnt{
        width: 80%;
        text-align: center;
        color: white;
        display: flex;
        flex-direction: column;
        margin: auto;
        padding: 50px 0;
        
   }

    .estimateTitle{
        font-size: 2.5em;
        font-weight: 700;
        color: #34d399;
    }

    .estimateSubtitle{
        font-size: 1.5em;
        color: #34d399;

    }



    :deep(.p-card-title){
        text-align: center;
        font-size: 24px;
    }

    :deep(.p-select-label){
        color: black !important;
    }
   

    .earningsCard{
        position:relative;
        margin-top:100px !important;
        background-color: white;
        color: grey;
        box-shadow: 0 0 6px rgba(0, 0, 0, .08);
        border: 1px solid #dedede;
        border-radius: 4px;
        width:80vw;
        margin: auto;
    }

    .formMainCnt{
        display: flex;
        flex-wrap: wrap;
    }
    
    .firstColumn{
        width: 50%;
        display: flex;
        flex-direction: column;
    }

    .secondColumn{
        width: 50%;
        display: flex;
        flex-direction: column;
    }

    .select{
        background-color: white;
    }


    .icon {
        width: 30%;
        background-color: white;
        border: 1px solid #3f3f46 !important;
    }
   
    .inputNumber{
        background-color: white;
    }

    :deep(input){
        background-color: white;
    }

    .estimateFormField{
        width: 40%;
        margin:auto;
    }

    label{
        margin-bottom: 5px;
        margin-top:20px;
        font-size: 18px;
    }

    .estimateButtonCnt {
        text-align: center;
        margin-top: 20px;
    }

    .estimateButton {
        width: 50%;
        height: 3em;
        font-size: 1.3em;
    }

   
</style>