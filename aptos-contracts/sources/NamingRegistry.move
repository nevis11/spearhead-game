module spearhead::NamingRegistry {
    use std::string::String;
    use std::signer;
    use aptos_framework::event;

    struct NameSetEvent has drop, store {
        user: address,
        name: String,
    }

    struct NameRegistry has key {
        names: map<address, String>,
    }

    public entry fun initialize(registry: &signer) {
        move_to(registry, NameRegistry {
            names: map{},
        });
    }

    public entry fun set_name(user: &signer, name: String) acquires NameRegistry {
        let user_address = signer::address_of(user);
        
        // Get the registry resource
        let registry_ref = borrow_global_mut<NameRegistry>(@spearhead);
        
        // Set the name for the user
        map::insert(&mut registry_ref.names, user_address, name);
        
        // Emit event
        event::emit_event(NameSetEvent {
            user: user_address,
            name: name,
        });
    }

    public fun get_name(user: address): String acquires NameRegistry {
        let registry_ref = borrow_global<NameRegistry>(@spearhead);
        if (map::contains(&registry_ref.names, user)) {
            *map::borrow(&registry_ref.names, user)
        } else {
            string::utf8(b"")
        }
    }

    #[view]
    public fun my_name(user: address): String acquires NameRegistry {
        get_name(user)
    }
}