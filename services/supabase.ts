
// @ts-ignore
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Define types for the payloads
export interface WaitlistPayload {
    email: string;
    role: 'renter' | 'lister' | 'both';
}

export interface ContactPayload {
    email: string;
    name: string;
    message: string;
}

// Helper to safely get env vars from either process.env or import.meta.env
const getEnvVar = (key: string): string | undefined => {
    // 1. Try standard process.env (if defined)
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
        return process.env[key];
    }
    
    // 2. Try Vite's import.meta.env with VITE_ prefix
    // @ts-ignore
    if (typeof import.meta !== 'undefined' && import.meta.env) {
        // @ts-ignore
        const viteKey = `VITE_${key}`;
        // @ts-ignore
        if (import.meta.env[viteKey]) return import.meta.env[viteKey];
        // @ts-ignore
        if (import.meta.env[key]) return import.meta.env[key];
    }
    
    return undefined;
};

const SUPABASE_URL = getEnvVar('SUPABASE_URL');
const SUPABASE_ANON_KEY = getEnvVar('SUPABASE_ANON_KEY');

// Initialize Supabase Client
let supabase: any = null;

if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
        supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log(`[Supabase] Client initialized with URL: ${SUPABASE_URL.substring(0, 15)}...`);
    } catch (err) {
        console.error("[Supabase] Failed to initialize client:", err);
    }
} else {
    console.warn("[Supabase] Missing credentials. Check your .env file. Needed: SUPABASE_URL, SUPABASE_ANON_KEY");
}

export const submitToSupabase = async (
    action: 'join_waitlist' | 'send_message', 
    payload: WaitlistPayload | ContactPayload
): Promise<{ success: boolean; error?: string }> => {
    
    // Fallback to Demo Mode if no connection
    if (!supabase) {
        console.warn(`[Demo Mode] Supabase not connected. Simulating ${action} success.`);
        console.log("Payload received:", payload);
        return new Promise(resolve => setTimeout(() => resolve({ success: true }), 1500));
    }

    try {
        let error;

        if (action === 'join_waitlist') {
            const data = payload as WaitlistPayload;
            console.log("[Supabase] Inserting into 'waitlist'...", data);
            
            const result = await supabase
                .from('waitlist')
                .insert([{ 
                    email: data.email, 
                    role: data.role 
                }]);
            error = result.error;

        } else if (action === 'send_message') {
            const data = payload as ContactPayload;
            console.log("[Supabase] Inserting into 'messages'...", data);

            const result = await supabase
                .from('messages')
                .insert([{ 
                    email: data.email, 
                    name: data.name,
                    message: data.message
                }]);
            error = result.error;
        }

        if (error) {
            console.error("[Supabase] Insert Error:", error);
            
            // Helper for common "Table not found" error (PostgREST code 42P01 or similar REST errors)
            if (error.code === '42P01' || error.message.includes('Could not find the table')) {
                console.error(`[URGENT] The table for '${action}' does not exist in your Supabase database. Please run the SQL creation script.`);
                return { success: false, error: "Database configuration error: Table missing." };
            }

            throw new Error(error.message);
        }

        console.log("[Supabase] Submission successful");
        return { success: true };

    } catch (err: any) {
        console.error('[Supabase] Unexpected Error:', err);
        return { success: false, error: err.message || 'Failed to save data' };
    }
};
