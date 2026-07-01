namespace Notary_System_API_Integration.Models
{
    public class NotaryService
    {
        public int ServiceID { get; set; }
        public int DocumentID { get; set; }
        public DateTime ServiceDate { get; set; }
        public decimal Fee { get; set; }
    }
}
