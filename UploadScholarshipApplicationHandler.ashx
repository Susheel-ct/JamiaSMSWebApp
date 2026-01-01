<%@ WebHandler Language="C#" Class="UploadScholarshipApplicationHandler" %>

using System;
using System.Web;
using System.IO;
public class UploadScholarshipApplicationHandler : IHttpHandler {
    
    public void ProcessRequest (HttpContext context)  {
        string timeStamp = context.Request.QueryString["timestamp"].ToString();
        if (context.Request.Files.Count > 0)
        {
            HttpFileCollection files = context.Request.Files;
            for (int i = 0; i < files.Count; i++)
            {
                HttpPostedFile file = files[i];
                string fname;
                if (HttpContext.Current.Request.Browser.Browser.ToUpper() == "IE" || HttpContext.Current.Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER") 
                {
                    string[] testfiles = file.FileName.Split(new char[] { '\\' });
                    fname = testfiles[testfiles.Length - 1];
                }
                else
                {
                    fname = file.FileName;
                }

                fname = Path.Combine(context.Server.MapPath("ScholarshipApproveApplication/"), timeStamp + "_" + fname);
                file.SaveAs(fname);
            }
        }
        context.Response.ContentType = "text/plain";
    }
 
    public bool IsReusable {
        get {
            return false;
        }
    }

}