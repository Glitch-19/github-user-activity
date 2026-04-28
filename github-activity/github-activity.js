try{const username = process.argv[2];
async function getActivity(){
    const url=`https://api.github.com/users/${username}/events`;
    const response=await fetch(url);
    if(response.status === 400){
        throw new Error(`Failed to fetch data: ${response.status} ${response.statusText}`);
        return;
    }
    if(!response.ok){
   console.log("GitHub API error");
   return;
}
    const events=await response.json();
    if(events.length===0){
   console.log("No recent activity found");
   return;
}

    for (let event of events){
        if(!event.repo){
      continue;
   }
        const type=event.type;
        const repo=event.repo.name;

        if(type==="CreateEvent"){
            ref_type=event.payload.ref_type;
            console.log(`created ${ref_type} in ${repo}`);
        }
        else if(type === "PushEvent"){
            let commits = event.payload.commits?.length;

 if(!commits){

   const res=await fetch(`https://api.github.com/repos/${repo}/commits`);

   const data=await res.json();

   commits=data.length;
 }

 console.log(
 `Pushed ${commits} commits to ${repo}`
 );

        }else if (type === "WatchEvent"){
            console.log(`starred ${repo}`);
        }else if (type === "ForkEvent"){
            console.log(`forked ${repo}`);
        }else if (type === "IssuesEvent"){
            const action=event.payload.action;
            console.log(`${action} an issue in ${repo}`);
        }else if (type === "IssueCommentEvent"){
            const action=event.payload.action;
            console.log(`${action} a comment on an issue in ${repo}`);
        }else if (type === "PullRequestEvent"){
            const action=event.payload.action;
            console.log(`${action} a pull request in ${repo}`);
        }
    }
}
getActivity();``
}catch(error){
    console.error("something went wrong: ", error.message);
}
