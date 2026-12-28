ServerEvents.recipes(e => {
    e.remove({mod: 'nuclearcraft', not: {type: 'nuclearcraft:fission_reactor_controller' && 'nuclearcraft:fuel_reprocessor' && 'nuclearcraft:isotope_separator' && 'nuclearcraft:rock_crusher'}})

})