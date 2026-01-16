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
    email: "",
    password: ""
})
const loading = ref(false)

const v$ = useVuelidate(rules, stateInputs)

async function submitForm() {
    v$.value.$touch()
    if (!v$.value.$invalid) return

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

                    <BaseButton @click="submitForm" :loading="loading" :label="'Sign Up'" />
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
