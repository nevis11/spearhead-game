module spearhead::naming_registry {
    use std::string::String;
    use aptos_framework::event;
    use std::signer;
    use std::collections::table::{Self, Table};

    struct NameRegistry has key {
        names: Table<address, String>,
    }

    struct NameSetEvent has drop, store {
        user: address,
        name: String,
    }

    public entry fun init_module(account: &signer) {
        let registry = NameRegistry {
            names: table::new(),
        };
        move_to(account, registry);
    }

    public entry fun set_name(account: &signer, name: String) {
        let addr = signer::address_of(account);
        
        // Get the registry
        let registry = borrow_global_mut<NameRegistry>(@spearhead);
        
        // Set the name for the user
        if (table::contains(&registry.names, addr)) {
            table::remove(&mut registry.names, addr);
        }
        table::insert(&mut registry.names, addr, name);
        
        // Emit event
        event::emit(NameSetEvent {
            user: addr,
            name: name,
        });
    }

    #[view]
    public fun get_name(user: address): String {
        let registry = borrow_global<NameRegistry>(@spearhead);
        if (table::contains(&registry.names, user)) {
            table::borrow(&registry.names, user)
        } else {
            string::utf8(b"")
        }
    }

    #[view]
    public fun my_name(account: &signer): String {
        let addr = signer::address_of(account);
        get_name(addr)
    }
}