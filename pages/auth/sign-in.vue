<script setup>

import { useVuelidate } from '@vuelidate/core'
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

const v$ = useVuelidate(rules, stateInputs)
</script>

<template>
    <div class="bg-white h-screen">
        <div class="flex justify-between">
            <div></div>
            <div class="w-[300px] mt-20">
                <div class="flex flex-col gap-2">
                    <h1 class="text-2xl mb-3">Sign In</h1>

                    <input
                        type="text"
                        name="email"
                        placeholder="Email"
                        id=""
                        class="focus:bg-focus-900 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 focus:border-gray-700 focus:focus:border-brand-800"
                    />
                    <div class="input-errors" v-for="error of v$.email.$errors" :key="error.$uid">
                        <div class="error-msg text-red-800">{{ error.$message }}</div>
                    </div>
                    
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        id=""
                        class="focus:bg-focus-900 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 focus:border-gray-700 focus:focus:border-brand-800"
                    />

                    <p class="text-sm font-normal text-center text-gray-700 dark:text-gray-500 sm:text-start">
                        Dont have an account ?
                        <NuxtLink to="/auth/sign-up" class="text-indigo-500 hover:text-brand-600 font-semibold"
                            >Sign Up</NuxtLink
                        >
                    </p>
                </div>
            </div>
            <div></div>
        </div>
    </div>
</template>
