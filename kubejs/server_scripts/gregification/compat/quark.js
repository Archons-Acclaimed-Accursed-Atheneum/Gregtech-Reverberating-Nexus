if (Platform.isLoaded("quark")) {
    ServerEvents.recipes(event => {
        event.shapeless('quark:blackstone_furnace', [
        'minecraft:furnace'
        ])

        event.shapeless('quark:deepslate_furnace', [
        'quark:blackstone_furnace'
        ])

        event.shapeless('minecraft:furnace', [
        'quark:deepslate_furnace'
        ])

        event.shapeless('minecraft:furnace', [
        'quark:blackstone_furnace'
        ])

        event.blasting('4x quark:clear_shard', '#forge:sandstone', 0, 200)

        event.recipes.gtceu.macerator('dragon_skin_crushing')
        .itemInputs('irons_spellbooks:dragonskin')
        .itemOutputs('16x quark:dragon_scale')
        .duration(40)
        .EUt(128)
    })
}