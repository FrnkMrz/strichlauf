motif("Telefonzelle",{
  things:{
    telefonzelle:"<path d=\"M-11 1V-42H11V1ZM-8-38H8V-14H-8Z\" fill=\"#f2c230\" fill-rule=\"evenodd\" stroke=\"#20242f\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-8-38H8V-14H-8Z\" fill=\"#cfe4fb\" fill-opacity=\".42\" stroke=\"#20242f\" stroke-width=\"1.4\"/><path d=\"M-11-40H11\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"2.2\"/><path d=\"M-3-28Q0-30 3-28\" fill=\"none\" stroke=\"#20242f\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>"
  },
  rules:{
    PHONEBOOTH:{halt:true},
    telefonzelle:{sights:1,dark:1,once:true}
  }
});
