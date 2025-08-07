'use client';

class GeotabLogin {
    constructor(options = {}){
        if (typeof window === 'undefined' || !window.GeotabApi) {
            throw new Error('GeotabApi is not available. Make sure the script is loaded.');
          }
          this.api = new window.GeotabApi(options);
    }

    login(server, database, email, password, em){
        return new Promise((resolve, reject) => {
            try{
                this.api.authenticate(server, database, email, password,
                    () => {
                        console.log('Login successful');
                        resolve();
                    },
                    (errStr, errObj) => {
                        console.error('Login failed', errStr, errObj);
                        reject(errStr);
                    },
                    rememberMe
                );
            }catch(err){
                reject(err);
            }
        });
    }

    attemptAutoLogin(){
        return new Promise((resolve) => {
            this.api.getSession((credentials, server) => {
                if(credentials && credentials.userName){
                    resolve(true);
                }else{
                    resolve(false);
                }
            });
        });
    }

    getApi(){
        return this.api;
    }
}
export default GeotabLogin;