<script setup>
import { useVuelidate } from "@vuelidate/core"
import { required, email } from "@vuelidate/validators"

definePageMeta({
    layout: "auth"
})

const rules = {
    email: { required, email }, // Matches state.email
    password: { required } // Matches state.password
}

const stateInputs = ref({
    email: "test@m.com",
    password: ""
})
const loading = ref(false)
const test = ref('')

const v$ = useVuelidate(rules, stateInputs)

// async function onChange(e) {
//     console.log(e.target.value)
// }

async function submitForm() {
    console.log("stateInputs", stateInputs)

    v$.value.$touch()
    const isValid = v$.value.$validate()
    if (!isValid) return

    try {
        loading.value = true
        const res = await $fetch("/api/auth/register", {
            method: "POST",
            body: JSON.stringify(stateInputs.value)
        })

        loading.value = false
        console.log("res", res)
    } catch (error) {
        loading.value = false
        console.log("error", error)
    }
}
</script>

<template>
    <div class="bg-white h-screen">
        <div class="flex justify-center">
            <div class="w-[300px] mt-20">
                <div class="flex flex-col gap-2">
                    <h1 class="text-2xl mb-3">Sign Up</h1>
                    <!-- {{ stateInputs }}
                    <input
                        @input="onChange"
                        :value="test"
                        class="focus:bg-focus-900 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 focus:border-gray-700 focus:focus:border-brand-800"
                    /> -->
                    <FormError :errors="v$.email.$errors">
                        <BaseInput
                            v-model="stateInputs.email"
                            :type="'email'"
                            :name="'email'"
                            :placeholder="'example@mail.com'"
                        />
                    </FormError>

                    <FormError :errors="v$.password.$errors">
                        <BaseInput
                            v-model="stateInputs.password"
                            :type="'password'"
                            :name="'password'"
                            :placeholder="''"
                        />
                    </FormError>
                    <button @click="submitForm()">tset</button>
                    <BaseButton @onclick="submitForm" :loading="loading" :label="'Sign Up'" />
                    <p class="text-sm font-normal text-center text-gray-700 dark:text-gray-500 sm:text-start">
                        have an account ?
                        <NuxtLink to="/auth/sign-in" class="text-indigo-500 hover:text-brand-600 font-semibold"
                            >Sign In</NuxtLink
                        >
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>
