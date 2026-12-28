if (Platform.isLoaded('galosphere')) {
    ServerEvents.recipes(event => {
        const GTM = event.recipes.gtceu
        GTM.chemical_reactor('pink_salt')
            .itemInputs('13x galosphere:pink_salt')
            .inputFluids('gtceu:sulfuric_acid 4000')
            .itemOutputs('8x gtceu:salt_dust', '2x gtceu:hematite_dust', '3x gtceu:calcium_carbonate_dust')
            .duration(200)
            .EUt(32)

        GTM.chemical_reactor('rose_pink_salt')
            .itemInputs('13x galosphere:rose_pink_salt')
            .inputFluids('gtceu:sulfuric_acid 4000')
            .itemOutputs('9x gtceu:salt_dust', '1x gtceu:hematite_dust', '3x gtceu:calcium_carbonate_dust')
            .duration(200)
            .EUt(32)

        GTM.chemical_reactor('pastel_salt')
            .itemInputs('13x galosphere:pastel_pink_salt')
            .inputFluids('gtceu:sulfuric_acid 4000')
            .itemOutputs('11x gtceu:salt_dust', '2x gtceu:calcium_carbonate_dust')
            .duration(200)
            .EUt(32)

        GTM.extractor('allurite_shard_to_echonite')
            .itemInputs('galosphere:allurite_shard')
            .outputFluids('gtceu:echoite 2')
            .itemOutputs('echo_shard')
            .duration(200)
            .EUt(32)

        GTM.extractor('allurite_to_echonite')
            .itemInputs('galosphere:allurite_block')
            .outputFluids('gtceu:echoite 8')
            .itemOutputs('gtceu:echo_shard_block')
            .duration(200)
            .EUt(32)

        GTM.extractor('lumiere_shard_to_argentostannum')
            .itemInputs('galosphere:lumiere_shard')
            .outputFluids('gtceu:glowstone 72')
            .itemOutputs('gtceu:argentostannum_dust')
            .duration(200)
            .EUt(32)

        GTM.extractor('lumiere_to_argentostannum')
            .itemInputs('galosphere:lumiere_block')
            .outputFluids('gtceu:glowstone 288')
            .itemOutputs('4x gtceu:argentostannum_dust')
            .duration(200)
            .EUt(32)

        GTM.autoclave('argentostannum_to_lumium')
            .itemInputs('gtceu:argentostannum_dust')
            .inputFluids('gtceu:glowstone 72')
            .itemOutputs('gtceu:lumium_dust')
            .duration(200)
            .EUt(32)
    })}