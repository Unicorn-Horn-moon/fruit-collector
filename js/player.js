class Player{
    constructor(){
     this.index=null
     this.name=null
     this.rank=null
     this.score=0
     this.distance=0
    }

    getCount(){
        database.ref("playerCount").on("value",(data)=>{
            playerCount=data.val()
        })
    }
    
    updateCount(count){
        database.ref("/").update({
            playerCount:count
        })
    }

    update(){
        var playerIndex="players/player"+this.index
        database.ref(playerIndex).set({
            name:this.name, 
            distance:this.distance,
            score:this.score
        })
            }

            static getPlayerInfo(){
                database.ref("players").on("value",(data)=>{
                    allPlayers=data.val()
                })

            }
            static updatePlayerAtEnd(rank){
                database.ref("/").update({
                    playerAtEnd:rank
                })

            }

            getPlayerAtEnd(){
                database.ref("getPlayerAtEnd").on("value",(data)=>{
                    this.rank=data.val()
                })
            }
}